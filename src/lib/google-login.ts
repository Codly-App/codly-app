// Entra com o Google pelo Supabase. No celular usa a tela de contas do próprio aparelho;
// na web a página vai até o Google e volta logada. Devolve true quando o login já terminou.
import { Capacitor } from "@capacitor/core";
import { FirebaseAuthentication } from "@capacitor-firebase/authentication";
import { siteUrl } from "@/lib/site-url";
import { supabase } from "@/lib/supabase/client";

export async function signInWithGoogle() {
    if (!Capacitor.isNativePlatform()) {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: siteUrl(),
                queryParams: { prompt: "select_account" },
            },
        });

        if (error) throw error;

        return false;
    }

    const result = await FirebaseAuthentication.signInWithGoogle().catch(
        (error: unknown) => {
            if (String(error).toLowerCase().includes("cancel")) return null;

            throw error;
        },
    );

    if (!result) return false;

    const token = result.credential?.idToken;

    if (!token) throw new Error("O Google não devolveu o login.");

    const { error } = await supabase.auth.signInWithIdToken({
        provider: "google",
        token,
    });

    if (error) throw error;

    return true;
}
