// Botão "Trocar foto": abre a escolha de arquivo, envia a imagem e mostra o motivo se algo der errado.
"use client";

import { useRef } from "react";
import { FiCamera } from "react-icons/fi";
import { useUpdateAvatar } from "@/hooks/useUpdateAvatar";
import { apiErrorMessage } from "@/lib/api-error";

export function ChangeAvatarButton() {
    const input = useRef<HTMLInputElement>(null);
    const { mutate, isPending, isError, error } = useUpdateAvatar();

    return (
        <div className="flex flex-col items-center gap-1">
            <input
                ref={input}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="sr-only"
                aria-label="Escolher nova foto de perfil"
                onChange={(event) => {
                    const file = event.target.files?.[0];

                    if (file) mutate(file);

                    event.target.value = "";
                }}
            />
            <button
                type="button"
                disabled={isPending}
                onClick={() => input.current?.click()}
                className="flex items-center gap-2 rounded-full bg-surface px-3 py-1.5 text-xs font-semibold text-title transition active:scale-95 disabled:opacity-60"
            >
                <FiCamera aria-hidden />
                {isPending ? "Enviando..." : "Trocar foto"}
            </button>
            {isError && (
                <p role="alert" className="text-xs text-danger">
                    {error instanceof Error && !("response" in error)
                        ? error.message
                        : apiErrorMessage(
                              error,
                              "Não foi possível trocar a foto.",
                          )}
                </p>
            )}
        </div>
    );
}
