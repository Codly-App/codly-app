// Campo e botão para salvar a senha nova.
"use client";

import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";
import { getErrorMessage } from "@/components/login/data/auth-errors";
import { supabase } from "@/lib/supabase/client";

export function NewPasswordForm() {
    const router = useRouter();
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    async function save(event: FormEvent) {
        event.preventDefault();

        if (password.length < 8) {
            setError("A senha deve ter pelo menos 8 caracteres.");
            return;
        }

        setSaving(true);

        const { data } = await supabase.auth.getSession();

        if (!data.session) {
            setError("O link venceu. Peça outro na tela de entrada.");
            setSaving(false);
            return;
        }

        const result = await supabase.auth.updateUser({ password });

        setSaving(false);

        if (result.error) setError(getErrorMessage(result.error));
        else router.replace("/");
    }

    return (
        <form onSubmit={save} className="flex w-full max-w-xs flex-col gap-3">
            <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-label="Nova senha"
                placeholder="Nova senha"
                autoComplete="new-password"
                className="rounded-xl bg-surface px-4 py-3 text-base"
            />
            {error && (
                <p role="alert" className="text-sm text-danger">
                    {error}
                </p>
            )}
            <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-primary px-4 py-3 font-semibold text-on-primary disabled:opacity-60"
            >
                Salvar senha
            </button>
        </form>
    );
}
