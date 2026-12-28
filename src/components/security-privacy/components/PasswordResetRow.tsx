// Linha para pedir por e-mail o link de troca de senha.
"use client";

import { useState } from "react";
import { FiKey } from "react-icons/fi";
import { getCurrentUser } from "@/lib/auth";
import { siteUrl } from "@/lib/site-url";
import { supabase } from "@/lib/supabase/client";

type Status = "idle" | "sending" | "sent" | "error";

const MESSAGES: Record<Status, string> = {
    idle: "Enviaremos um link para o seu e-mail.",
    sending: "Enviando...",
    sent: "Link enviado. Confira sua caixa de entrada.",
    error: "Não foi possível enviar. Tente novamente.",
};

export function PasswordResetRow() {
    const [status, setStatus] = useState<Status>("idle");
    const user = getCurrentUser();
    const email = user?.email;

    if (!email || !user?.usesPassword) {
        return (
            <p className="p-4 text-sm text-foreground/70">
                Você entra com o Google. A senha é gerenciada pela sua conta
                Google.
            </p>
        );
    }

    const handleReset = async () => {
        setStatus("sending");
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: siteUrl("/reset-password/"),
        });

        setStatus(error ? "error" : "sent");
    };

    return (
        <button
            type="button"
            onClick={handleReset}
            disabled={status === "sending"}
            className="flex items-center gap-3 p-4 text-left transition active:scale-95 disabled:opacity-60"
        >
            <FiKey aria-hidden className="text-xl text-primary" />
            <span className="flex flex-col">
                <span className="font-medium text-title">Redefinir senha</span>
                <span className="text-sm text-foreground/70">
                    {MESSAGES[status]}
                </span>
            </span>
        </button>
    );
}
