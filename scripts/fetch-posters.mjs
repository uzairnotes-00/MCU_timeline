import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const posterDir = path.join(root, "assets", "posters");
const force = process.argv.includes("--force");
const ua = "MCU-Timeline/1.0 (local personal project)";

const sourceCode = fs.readFileSync(path.join(root, "js", "data.js"), "utf8");
const sandbox = {};
vm.runInNewContext(`${sourceCode}\n;globalThis.__timeline = MCU_TIMELINE;`, sandbox);
const timeline = sandbox.__timeline;

fs.mkdirSync(posterDir, { recursive: true });

const cleanUrl = (url) => url.split("?")[0];

async function getJson(url, attempt = 1) {
  const response = await fetch(url, { headers: { "User-Agent": ua, Accept: "application/json" } });
  if (response.status === 429 && attempt <= 4) {
    await new Promise((resolve) => setTimeout(resolve, 15000 * attempt));
    return getJson(url, attempt + 1);
  }
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  return response.json();
}

async function wikiPoster(page) {
  const slug = encodeURIComponent(page.replace(/ /g, "_"));
  const data = await getJson(`https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`);
  const url = data.originalimage?.source || data.thumbnail?.source;
  if (!url) throw new Error("no page image");
  return cleanUrl(url);
}

async function wikiSearchPoster(query) {
  const data = await getJson(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srlimit=1&format=json`);
  const result = data.query?.search?.[0]?.title;
  if (!result) throw new Error("no search result");
  return wikiPoster(result);
}

async function tvmazePoster(query) {
  const show = await getJson(`https://api.tvmaze.com/singlesearch/shows?q=${encodeURIComponent(query)}`);
  const url = show.image?.medium || show.image?.original;
  if (!url) throw new Error("no show image");
  return cleanUrl(url);
}

async function download(url, destination, attempt = 1) {
  const response = await fetch(url, { headers: { "User-Agent": ua, Accept: "image/*" } });
  if (response.status === 429 && attempt <= 4) {
    await new Promise((resolve) => setTimeout(resolve, 15000 * attempt));
    return download(url, destination, attempt + 1);
  }
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length < 2048) throw new Error(`image too small (${buffer.length} bytes)`);
  fs.writeFileSync(destination, buffer);
  return buffer.length;
}

const results = [];
for (const item of timeline) {
  const destination = path.join(posterDir, `${item.id}.jpg`);
  if (!force && fs.existsSync(destination)) {
    results.push({ id: item.id, status: "cached", bytes: fs.statSync(destination).size });
    continue;
  }
  const attempts = [];
  const source = item.posterSource || { kind: "none" };
  if (source.kind === "wiki") {
    attempts.push(() => wikiPoster(source.page));
    attempts.push(() => wikiSearchPoster(`${item.title} Marvel Studios`));
  } else if (source.kind === "tvmaze") {
    attempts.push(() => tvmazePoster(source.query));
    attempts.push(() => wikiSearchPoster(`${item.title} Marvel Studios television series`));
  }
  let saved = false;
  for (const attempt of attempts) {
    try {
      const url = await attempt();
      const bytes = await download(url, destination);
      results.push({ id: item.id, status: "downloaded", bytes, url });
      console.log(`ok   ${item.id} (${Math.round(bytes / 1024)} KB)`);
      saved = true;
      break;
    } catch (error) {
      results.push({ id: item.id, status: "attempt-failed", error: String(error.message) });
    }
  }
  if (!saved) console.log(`FAIL ${item.id} (${item.title})`);
  await new Promise((resolve) => setTimeout(resolve, 1100));
}

const manifestPath = path.join(posterDir, "manifest.json");
fs.writeFileSync(manifestPath, JSON.stringify({ generated: new Date().toISOString(), results }, null, 2));
const failed = results.filter((entry) => entry.status === "attempt-failed" && !results.some((other) => other.id === entry.id && (other.status === "downloaded" || other.status === "cached")));
console.log(`\n${timeline.length} titles · ${results.filter((r) => r.status === "downloaded").length} downloaded · ${results.filter((r) => r.status === "cached").length} cached · ${new Set(failed.map((f) => f.id)).size} failed`);
