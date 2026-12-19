// Boost X round 2026-12-18: validate POSTS.json and copy it to output.
// Fifth round, play code makefun-mesa-isthmus-volcano, four quote posts.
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
const ids: string[] = [];
for (const url of data.posts) {
  const match = /^https:\/\/x\.com\/eigszm\/status\/(\d+)$/.exec(url);
  if (!match) throw new Error(`unexpected post url: ${url}`);
  if (seen.has(match[1])) throw new Error("duplicate post ids");
  seen.add(match[1]);
  ids.push(match[1]);
}
if (ids.length !== 4) throw new Error("this round entered four posts");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify({ posts: data.posts }) + "\n");
console.log(`wrote ${data.posts.length} posts`);
