// Cadastra o aparelho do celular na API para receber notificações (conquistas e atividade de amigos).
// Só funciona no app nativo; na web não faz nada. A API é quem decide e envia cada notificação.
import { Capacitor } from "@capacitor/core";
import { PushNotifications } from "@capacitor/push-notifications";
import { api } from "@/lib/api";

export async function registerPush() {
    if (!Capacitor.isNativePlatform()) return;

    const platform = Capacitor.getPlatform();

    if (platform !== "android" && platform !== "ios") return;

    const permission = await PushNotifications.requestPermissions();

    if (permission.receive !== "granted") return;

    await PushNotifications.removeAllListeners();
    await PushNotifications.addListener("registration", ({ value }) => {
        api.post("/me/push-token", { token: value, platform }).catch(
            () => undefined,
        );
    });
    await PushNotifications.register();
}
