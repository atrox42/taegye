import { readdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const host = "taegye.co.kr";
const origin = `https://${host}`;

const files = await readdir(publicDir);
let key = "";
for (const file of files) {
  if (!/^[A-Za-z0-9-]{8,128}\.txt$/.test(file)) continue;
  const body = (await readFile(join(publicDir, file), "utf8")).trim();
  if (body === file.slice(0, -4)) {
    key = body;
    break;
  }
}
if (!key) {
  console.error("IndexNow key file not found in public/");
  process.exit(1);
}

const sitemapUrl = process.env.INDEXNOW_SITEMAP || `${origin}/sitemap.xml`;
const sitemapRes = await fetch(sitemapUrl);
if (!sitemapRes.ok) {
  console.error("sitemap", sitemapRes.status);
  process.exit(1);
}
const sitemap = await sitemapRes.text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (!urlList.length) {
  console.error("sitemap has no URLs");
  process.exit(1);
}

const payload = {
  host,
  key,
  keyLocation: `${origin}/${key}.txt`,
  urlList,
};

const endpoints = [
  "https://searchadvisor.naver.com/indexnow",
  "https://api.indexnow.org/indexnow",
];

let failed = false;
for (const endpoint of endpoints) {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const text = (await res.text()).replace(/\s+/g, " ").trim();
  console.log(`${res.status} ${endpoint} urls=${urlList.length}${text ? ` ${text.slice(0, 240)}` : ""}`);
  if (res.status !== 200 && res.status !== 202) failed = true;
}
process.exit(failed ? 1 : 0);
