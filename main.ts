import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const raw = readFileSync(join(root, "POSTS.json"), "utf8");
const data = JSON.parse(raw);

if (!data || !Array.isArray(data.posts)) {
  throw new Error("POSTS.json needs a posts list");
}
if (data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("posts must hold 1 to 4 addresses");
}
const seen = new Set();
for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/wqg08kf\/status\/\d+$/.test(url)) {
    throw new Error(`Unexpected post address: ${url}`);
  }
  if (seen.has(url)) throw new Error(`Duplicate post: ${url}`);
  seen.add(url);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "posts.json"), JSON.stringify({ posts: data.posts }, null, 2) + "\n");
const ids = data.posts.map((u) => u.split("/").pop());
console.log(`Validated ${data.posts.length} posts: ${ids.join(", ")}`);
