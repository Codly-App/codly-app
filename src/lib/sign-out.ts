// Sai da conta: para as notificações deste aparelho e desloga do Google e do app.
// Se a parte do celular falhar, a pessoa sai mesmo assim.

import { Capacitor } from "@capacitor/core";
import { FirebaseAuthentication } from "@capacitor-firebase/authentication";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { clearHomeWidget } from "@/lib/home-widget";
import { clearSavedCache } from "@/lib/offline-cache";
import { unregisterPush } from "@/lib/push";

export async function signOutUser() {
    await unregisterPush().catch(() => undefined);

    if (Capacitor.isNativePlatform()) {
        await FirebaseAuthentication.signOut().catch(() => undefined);
    }

    clearSavedCache();
    await clearHomeWidget();
    await signOut(auth);
}
