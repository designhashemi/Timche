import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";

const root = resolve("out");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const port = Number(process.argv[2] ?? process.env.PORT ?? 3000);
const types = {
  ".css": "text/css", ".html": "text/html; charset=utf-8", ".js": "text/javascript",
  ".json": "application/json", ".svg": "image/svg+xml", ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8", ".webm": "video/webm", ".webp": "image/webp",
};

async function locate(pathname) {
  const file = resolve(root, `.${decodeURIComponent(pathname)}`);
  if (file !== root && !file.startsWith(`${root}${sep}`)) return undefined;
  const info = await stat(file).catch(() => undefined);
  if (info?.isFile()) return file;
  const folderIndex = resolve(file, "index.html");
  if (info?.isDirectory() && (await stat(folderIndex).catch(() => undefined))?.isFile()) return folderIndex;
}

await stat(resolve(root, "index.html")).catch(() => {
  console.error("Run npm run build before starting the static preview.");
  process.exit(1);
});

createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? "/", "http://localhost");
    const file = url.pathname.startsWith(`${basePath}/`)
      ? await locate(url.pathname.slice(basePath.length))
      : undefined;
    const target = file ?? resolve(root, "404.html");
    const info = await stat(target);
    response.writeHead(file ? 200 : 404, {
      "Content-Type": types[extname(target)] ?? "application/octet-stream",
      "Content-Length": info.size,
    });
    if (request.method === "HEAD") response.end();
    else createReadStream(target).pipe(response);
  } catch {
    response.writeHead(400).end();
  }
}).listen(port, "127.0.0.1", () => console.log(`Static preview: http://127.0.0.1:${port}${basePath}/`));
