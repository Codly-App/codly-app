// Cadastra o aparelho do celular na API para receber notificações (conquistas e atividade de amigos).
// Só funciona no app nativo; na web não faz nada. A API é quem decide e envia cada notificação.

import { Capacitor } from "@capacitor/core";
import { FirebaseMessaging } from "@capacitor-firebase/messaging";
import { api } from "@/lib/api";

const device: { token: string | null } = { token: null };

async function saveToken(token: string) {
    device.token = token;
    await api.post("/me/push-token", {
        token,
        platform: Capacitor.getPlatform(),
    });
}

export async function registerPush() {
    if (!Capacitor.isNativePlatform()) return;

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
    if (!device.token) return;

    await FirebaseMessaging.removeAllListeners();
    await api.delete("/me/push-token", { data: { token: device.token } });
    device.token = null;
}
