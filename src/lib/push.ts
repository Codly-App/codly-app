// Cadastra o aparelho na API para receber notificações, no app nativo ou no navegador.
// A API é quem decide e envia cada notificação.

import { Capacitor } from "@capacitor/core";
import { FirebaseMessaging } from "@capacitor-firebase/messaging";
import { api } from "@/lib/api";
import { deleteWebToken, getWebToken } from "@/lib/web-push";

const device: { token: string | null } = { token: null };

async function saveToken(token: string) {
    device.token = token;
    await api.post("/me/push-token", {
        token,
        platform: Capacitor.getPlatform(),
    });
}

export async function registerPush() {
    if (!Capacitor.isNativePlatform()) {
        const token = await getWebToken();

        if (token) await saveToken(token);
        return;
    }

    const { receive } = await FirebaseMessaging.requestPermissions();

    if (receive !== "granted") return;

    await FirebaseMessaging.removeAllListeners();
    await FirebaseMessaging.addListener("tokenReceived", ({ token }) => {
        saveToken(token).catch(() => undefined);
    });

    const { token } = await FirebaseMessaging.getToken();

    await saveToken(token);
}

export async function unregisterPush() {
    const { token } = device;

    if (!token) return;

    await api.delete("/me/push-token", { data: { token } });
    device.token = null;

    if (Capacitor.isNativePlatform()) {
        await FirebaseMessaging.removeAllListeners();
    } else {
        await deleteWebToken();
    }
}
