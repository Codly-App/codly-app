// Diz se o aluno está logado, sem logado ou se o login ainda está sendo conferido.
// Usado na página inicial para escolher entre a apresentação do Codly e o app.
"use client";

import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";

export type AuthStatus = "loading" | "in" | "out";

export function useAuthStatus(): AuthStatus {
    const [status, setStatus] = useState<AuthStatus>("loading");

    useEffect(
        () =>
            onAuthStateChanged(auth, (user) => setStatus(user ? "in" : "out")),
        [],
    );

    return status;
}
