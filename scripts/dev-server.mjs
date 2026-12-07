// Tiny local server for the static site, run by `npm run dev` inside `hexclave dev`.
// Serves files like Vercel does (clean URLs) and fills /hexclave/env.js from the
// environment variables that `hexclave dev` injects.
import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.env.PORT) || 3000;
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".json": "application/json",
  ".png": "image/png", ".jpg": "image/jpeg", ".mp3": "audio/mpeg", ".m4a": "audio/mp4",
  ".ogg": "audio/ogg", ".wav": "audio/wav", ".webm": "audio/webm",
};

if (!process.env.HEXCLAVE_PROJECT_ID) {
  console.warn("HEXCLAVE_PROJECT_ID is not set. Start with `npm run dev`, not `npm run dev:inner`.");
}

const envJs = () => `export const hexclaveEnv = ${JSON.stringify({
  projectId: process.env.HEXCLAVE_PROJECT_ID ?? "",
  publishableClientKey: process.env.HEXCLAVE_PUBLISHABLE_CLIENT_KEY ?? "",
  apiUrl: process.env.HEXCLAVE_API_URL ?? "",
}, null, 2)};\n`;

async function findFile(urlPath) {
  const clean = path.normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  const base = path.join(root, clean);
  if (!base.startsWith(root)) return null;
  for (const candidate of [base, `${base}.html`, path.join(base, "index.html")]) {
    try { if ((await stat(candidate)).isFile()) return candidate; } catch {}
  }
  return null;
}

http.createServer(async (req, res) => {
  try {
    const urlPath = new URL(req.url, "http://localhost").pathname;
    if (urlPath === "/hexclave/env.js") {
      res.writeHead(200, { "Content-Type": types[".js"], "Cache-Control": "no-store" });
      return res.end(envJs());
    }
    const file = await findFile(urlPath);
    if (!file) { res.writeHead(404, { "Content-Type": "text/plain" }); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] ?? "application/octet-stream" });
    res.end(await readFile(file));
  } catch (err) {
    console.error(err);
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Server error");
  }
}).listen(port, () => console.log(`Site running at http://localhost:${port}`));
