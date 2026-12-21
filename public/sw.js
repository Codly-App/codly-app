// Service worker do Codly: guarda os arquivos estáticos e mostra uma página
// de aviso quando o aluno abre o app sem internet. Não mexe nas chamadas à API.
const CACHE = "codly-v1";
const OFFLINE_URL = "/offline.html";

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches
            .open(CACHE)
            .then((cache) =>
                cache.addAll([OFFLINE_URL, "/icons/icon-192.png"]),
            ),
    );
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches
            .keys()
            .then((keys) =>
                Promise.all(
                    keys
                        .filter((key) => key !== CACHE)
                        .map((key) => caches.delete(key)),
                ),
            )
            .then(() => self.clients.claim()),
    );
});

self.addEventListener("fetch", (event) => {
    const { request } = event;
    const url = new URL(request.url);

    if (request.method !== "GET" || url.origin !== self.location.origin) return;

    // Páginas: sempre da internet, e se não houver, mostra a página offline
    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request).catch(() => caches.match(OFFLINE_URL)),
        );
        return;
    }

    // Arquivos estáticos: guarda na primeira vez e reaproveita depois
    if (
        url.pathname.startsWith("/_next/static/") ||
        url.pathname.startsWith("/icons/")
    ) {
        event.respondWith(
            caches.open(CACHE).then(async (cache) => {
                const saved = await cache.match(request);

                if (saved) return saved;

                const response = await fetch(request);

                if (response.ok) cache.put(request, response.clone());

                return response;
            }),
        );
    }
});
