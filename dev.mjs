// node dev.mjs → http://127.0.0.1:8766
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const FILES = { "/": "index.html", "/index.html": "index.html", "/rodowod.json": "rodowod.json", "/biblia_map.json": "biblia_map.json" };

createServer(async (req, res) => {
    const file = FILES[req.url.split("?")[0]];
    if (!file) return res.writeHead(404).end();
    const type = file.endsWith(".html") ? "text/html" : "application/json";
    res.writeHead(200, { "content-type": `${type}; charset=utf-8`, "cache-control": "no-store" }).end(await readFile(new URL(`public/${file}`, import.meta.url)));
}).listen(8766, "127.0.0.1", () => console.log("http://127.0.0.1:8766"));
