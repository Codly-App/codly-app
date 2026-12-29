// Sai da conta: para as notificações deste aparelho e desloga do Google e do app.
// Se a parte do celular falhar, a pessoa sai mesmo assim.

import { Capacitor } from "@capacitor/core";
import { FirebaseAuthentication } from "@capacitor-firebase/authentication";
import { clearDismissedNotifications } from "@/lib/dismissed-notifications";
import { clearHomeWidget } from "@/lib/home-widget";
import { clearSavedCache } from "@/lib/offline-cache";
import { unregisterPush } from "@/lib/push";
import { supabase } from "@/lib/supabase/client";

export async function signOutUser() {
    await unregisterPush().catch(() => undefined);

    if (Capacitor.isNativePlatform()) {
        await FirebaseAuthentication.signOut().catch(() => undefined);
    }

    clearSavedCache();
    clearDismissedNotifications();
    await clearHomeWidget();
    await supabase.auth.signOut();
}
