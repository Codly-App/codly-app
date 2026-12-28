// Notificações na versão web e no app instalado pelo navegador (PWA), usando o Firebase.
// O pedido de permissão precisa partir de um toque da pessoa, principalmente no iPhone.
import { Capacitor } from "@capacitor/core";
import { getFirebaseApp } from "@/lib/firebase";

const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;

export type WebPushStatus =
    | "hidden"
    | "unsupported"
    | "default"
    | "granted"
    | "denied";

export function webPushStatus(): WebPushStatus {
    if (typeof window === "undefined") return "hidden";
    if (Capacitor.isNativePlatform() || !VAPID_KEY) return "hidden";

    const supported =
        "serviceWorker" in navigator &&
        "PushManager" in window &&
        "Notification" in window;

    return supported ? Notification.permission : "unsupported";
}

export async function askWebPushPermission() {
    if (webPushStatus() !== "default") return webPushStatus() === "granted";

    return (await Notification.requestPermission()) === "granted";
}

async function messaging() {
    const firebase = await import("firebase/messaging");

    return { ...firebase, instance: firebase.getMessaging(getFirebaseApp()) };
}

export async function getWebToken() {
    if (webPushStatus() !== "granted") return null;

    const { getToken, instance } = await messaging();

    return getToken(instance, {
        vapidKey: VAPID_KEY,
        serviceWorkerRegistration: await navigator.serviceWorker.ready,
    });
}

export async function deleteWebToken() {
    const { deleteToken, instance } = await messaging();

    await deleteToken(instance);
}
