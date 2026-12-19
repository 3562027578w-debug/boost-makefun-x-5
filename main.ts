// Boost X round 2026-12-18: validate POSTS.json and copy it to output.
// Fifth round, play code makefun-oak-river-lantern, four quote posts.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const data = JSON.parse(raw);
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("posts must list 1 to 4 urls");
}
const seen = new Set<string>();
for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/eigszm\/status\/\d+$/.test(url)) {
    throw new Error(`unexpected post url: ${url}`);
  }
  if (seen.has(url)) throw new Error("duplicate post urls");
  seen.add(url);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify({ posts: data.posts }) + "\n");
console.log(`wrote ${data.posts.length} posts`);
