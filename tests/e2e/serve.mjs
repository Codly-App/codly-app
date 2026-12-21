// Servidor simples dos arquivos gerados pelo build (pasta out/), usado só nos testes de ponta a ponta.
// Imita a hospedagem: abre a pasta com index.html e responde 404 com a página não encontrada.
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";

const ROOT = join(process.cwd(), "out");
const PORT = Number(process.env.E2E_PORT ?? 4173);
const TYPES = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript",
    ".css": "text/css",
    ".json": "application/json",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".ico": "image/x-icon",
    ".woff2": "font/woff2",
    ".txt": "text/plain",
};

function find(urlPath) {
    const clean = normalize(decodeURIComponent(urlPath)).replace(
        /^(\.\.[/\\])+/,
        "",
    );
    const direct = join(ROOT, clean);

    if (existsSync(direct) && statSync(direct).isFile()) return direct;

    const index = join(direct, "index.html");

    return existsSync(index) ? index : null;
}

createServer((req, res) => {
    const file = find(new URL(req.url, "http://x").pathname);
    const target = file ?? join(ROOT, "404.html");
    const status = file ? 200 : 404;

    if (!existsSync(target)) {
        res.writeHead(404).end("Não encontrado");
        return;
    }

    res.writeHead(status, {
        "Content-Type": TYPES[extname(target)] ?? "application/octet-stream",
    });
    res.end(readFileSync(target));
}).listen(PORT, () => console.log(`E2E em http://localhost:${PORT}`));
