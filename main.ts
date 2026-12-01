// Boost-X entry: copy POSTS.json to the grader output directory.
// The house reads POSTS.json from the repository; this copy is only
// a determinism check — main.ts must exit 0 and write identical
// bytes on both runs.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const src = join(botDir, "POSTS.json");
const data = readFileSync(src);
const posts = JSON.parse(data.toString("utf8"));
if (!posts || !Array.isArray(posts.posts)) {
  throw new Error('POSTS.json must be {"posts": [...]}');
}
for (const url of posts.posts) {
  if (typeof url !== "string" || !url.startsWith("https://")) {
    throw new Error("each post must be an https URL string");
  }
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), data);
