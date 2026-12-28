// Service worker do Codly: guarda as telas e os arquivos do app para abrir sem internet
// e mostra as notificações. Nunca guarda chamadas à API.
const CACHE = "codly-v2";
const OFFLINE_URL = "/offline.html";
const PAGES = [
    "/",
    "/courses/",
    "/reset-password/",
    "/trail/",
    "/lessons/",
    "/profile/",
    "/ranking/",
    "/friends/",
    "/history/",
    "/settings/",
    "/preferences/",
    "/security-privacy/",
    "/plans/",
    "/login/",
    "/playground/",
    "/review/",
    "/daily/",
    "/projects/",
    "/certificates/",
    "/certificate/",
    "/privacy/",
    "/onboarding/",
    "/landing/",
];
const FILES = [
    OFFLINE_URL,
    "/icons/icon-192.png",
    "/sql-wasm.wasm",
    "/accent.js",
    "/manifest.webmanifest",
];
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/";

async function precache() {
    const cache = await caches.open(CACHE);
    const assets = new Set(FILES);

    for (const page of PAGES) {
        const response = await fetch(page).catch(() => null);

        if (!response?.ok) continue;

        await cache.put(page, response.clone());

        const html = await response.text();

        for (const [path] of html.matchAll(/\/_next\/static\/[^"'\\\s)]+/g)) {
            assets.add(path);
        }
    }

    await Promise.all(
        [...assets].map((path) => cache.add(path).catch(() => undefined)),
    );
}

self.addEventListener("install", (event) => {
    event.waitUntil(precache());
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

async function networkFirst(request, fallback) {
    const cache = await caches.open(CACHE);

    try {
        const response = await fetch(request);

        if (response.ok) cache.put(request, response.clone());

        return response;
    } catch {
        const saved = await cache.match(request, { ignoreSearch: true });

        return saved ?? (fallback ? cache.match(fallback) : Response.error());
    }
}

async function cacheFirst(request) {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(request);

    if (saved) return saved;

    const response = await fetch(request);

    if (response.ok || response.type === "opaque")
        cache.put(request, response.clone());

    return response;
}

self.addEventListener("fetch", (event) => {
    const { request } = event;
    const url = new URL(request.url);

    if (request.method !== "GET") return;

    if (request.url.startsWith(PYODIDE)) {
        event.respondWith(cacheFirst(request));
        return;
    }

    if (url.origin !== self.location.origin) return;

    if (request.mode === "navigate") {
        event.respondWith(networkFirst(request, OFFLINE_URL));
        return;
    }

    if (
        url.pathname.startsWith("/_next/static/") ||
        url.pathname.startsWith("/icons/")
    ) {
        event.respondWith(cacheFirst(request));
        return;
    }

    event.respondWith(networkFirst(request));
});

self.addEventListener("push", (event) => {
    const payload = event.data?.json() ?? {};
    const { title, body } = payload.notification ?? payload.data ?? {};

    event.waitUntil(
        self.registration.showNotification(title ?? "Codly", {
            body,
            icon: "/icons/icon-192.png",
            badge: "/icons/badge-96.png",
        }),
    );
});

self.addEventListener("notificationclick", (event) => {
    event.notification.close();
    event.waitUntil(
        self.clients
            .matchAll({ type: "window" })
            .then((open) =>
                open[0] ? open[0].focus() : self.clients.openWindow("/"),
            ),
    );
});
