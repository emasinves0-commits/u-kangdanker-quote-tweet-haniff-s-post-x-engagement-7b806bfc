// Entry program for the make.fun X engagement bounty.
// The house reads the X post named by POST.json itself; this program's
// only job is to copy POST.json from the repository into the output dir.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly rather than hand the house a POST.json it cannot use:
// the file must be a JSON object whose url is an X status address.
const post = JSON.parse(readFileSync(join(repoDir, "POST.json"), "utf8"));
const statusPattern =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]+\/status|i\/web\/status)\/\d+/;
if (typeof post?.url !== "string" || !statusPattern.test(post.url)) {
  throw new Error(`POST.json url is not an X status address: ${post?.url}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(repoDir, "POST.json"), join(outDir, "POST.json"));
console.log("POST.json copied to", outDir);
