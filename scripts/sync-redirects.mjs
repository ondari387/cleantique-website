#!/usr/bin/env node
/**
 * Copies content/redirects.json into vercel.json, which is where Vercel reads redirects for a static site.
 *   npm run sync:redirects            after editing content/redirects.json
 *   node scripts/sync-redirects.mjs --check   used by the build: stops it if the two files differ
 */
import { readFileSync, writeFileSync } from "node:fs";

const { redirects } = JSON.parse(readFileSync("content/redirects.json", "utf8"));
const config = JSON.parse(readFileSync("vercel.json", "utf8"));
const wanted = redirects.map((r) => ({ source: `${r.from.replace(/\/$/, "")}{/}?`, destination: r.to, permanent: true }));

if (process.argv.includes("--check")) {
  if (JSON.stringify(config.redirects) !== JSON.stringify(wanted)) {
    console.error("content/redirects.json has changed. Run `npm run sync:redirects` and commit vercel.json too.");
    process.exit(1);
  }
} else {
  writeFileSync("vercel.json", JSON.stringify({ ...config, redirects: wanted }, null, 2) + "\n");
  console.log(`${wanted.length} redirects written to vercel.json`);
}
