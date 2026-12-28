// Ações de login e cadastro: e-mail e senha, Google e recuperação de senha.
import { useRouter } from "next/navigation";
import { useState } from "react";
import { getErrorMessage } from "@/components/login/data/auth-errors";
import { validateRegister } from "@/components/login/schemas/register-validation";
import type { AuthMode, EmailAuthValues } from "@/components/login/types";
import { signInWithGoogle } from "@/lib/google-login";
import { siteUrl } from "@/lib/site-url";
import { supabase } from "@/lib/supabase/client";

export function useAuthActions() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    function clearMessages() {
        setError("");
        setNotice("");
    }

    async function run(action: () => Promise<void>) {
        if (loading) return;

        setLoading(true);

        try {
            await action();
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setLoading(false);
        }
    }

    async function googleLogin() {
        clearMessages();

        await run(async () => {
            if (await signInWithGoogle()) router.replace("/");
        });
    }

    async function emailAuth(
        mode: AuthMode,
        values: EmailAuthValues,
        captchaToken?: string,
    ) {
        clearMessages();

        const invalid = mode === "register" ? validateRegister(values) : null;

        if (invalid) {
            setError(invalid);
            return;
        }

        const email = values.email.trim().toLowerCase();
        const { password } = values;

        await run(async () => {
            const result =
                mode === "register"
                    ? await supabase.auth.signUp({
                          email,
                          password,
                          options: {
                              data: { full_name: values.name.trim() },
                              emailRedirectTo: siteUrl(),
                              captchaToken,
                          },
                      })
                    : await supabase.auth.signInWithPassword({
                          email,
                          password,
                          options: { captchaToken },
                      });

            if (result.error) throw result.error;

            if (result.data.session) router.replace("/");
            else setNotice("Enviamos um link para confirmar seu e-mail.");
        });
    }

    async function passwordReset(rawEmail: string, captchaToken?: string) {
        const email = rawEmail.trim().toLowerCase();

        if (!email) {
            setError("Informe seu e-mail para recuperar a senha.");
            return;
        }

        clearMessages();

        await run(async () => {
            const { error: failure } =
                await supabase.auth.resetPasswordForEmail(email, {
                    redirectTo: siteUrl("/reset-password/"),
                    captchaToken,
                });

            if (failure) throw failure;

            setNotice(
                "Se o e-mail estiver cadastrado, você receberá instruções para redefinir sua senha.",
            );
        });
    }

    return {
        loading,
        error,
        notice,
        clearMessages,
        googleLogin,
        emailAuth,
        passwordReset,
    };
}
