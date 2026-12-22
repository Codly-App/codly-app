// Entra com o Google: no celular usa a tela de contas do próprio aparelho, na web abre a janela.
// Nos dois casos quem termina o login é o Firebase do app.

import { Capacitor } from "@capacitor/core";
import { FirebaseAuthentication } from "@capacitor-firebase/authentication";
import { FirebaseError } from "firebase/app";
import {
    GoogleAuthProvider,
    signInWithCredential,
    signInWithPopup,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export async function signInWithGoogle() {
    if (!Capacitor.isNativePlatform()) {
        await signInWithPopup(auth, googleProvider);
        return;
    }

    const result = await FirebaseAuthentication.signInWithGoogle().catch(
        (error: unknown) => {
            if (String(error).toLowerCase().includes("cancel")) {
                throw new FirebaseError("auth/popup-closed-by-user", "");
            }

            throw error;
        },
    );
    const idToken = result.credential?.idToken;

    if (!idToken) throw new Error("O Google não devolveu o login.");

    await signInWithCredential(auth, GoogleAuthProvider.credential(idToken));
}
