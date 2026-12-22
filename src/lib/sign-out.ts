// Sai da conta: para as notificações deste aparelho e desloga do Google e do app.
// Se a parte do celular falhar, a pessoa sai mesmo assim.

import { Capacitor } from "@capacitor/core";
import { FirebaseAuthentication } from "@capacitor-firebase/authentication";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { unregisterPush } from "@/lib/push";

export async function signOutUser() {
    if (Capacitor.isNativePlatform()) {
        await unregisterPush().catch(() => undefined);
        await FirebaseAuthentication.signOut().catch(() => undefined);
    }

    await signOut(auth);
}
