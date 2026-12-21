// Cartão de uma pessoa achada na busca, com o botão de pedir amizade.
"use client";

import { FiCheck, FiUserPlus } from "react-icons/fi";
import type { SearchUser } from "@/components/friends/types";
import { Avatar } from "@/components/ui/display/Avatar";
import { useFriendActions } from "@/hooks/useFriendActions";
import { apiErrorMessage } from "@/lib/api-error";

interface UserResultCardProps {
    readonly user: SearchUser;
}

const STATIC_LABELS = {
    friend: "Vocês são amigos",
    sent: "Pedido enviado",
} as const;

export function UserResultCard({ user }: UserResultCardProps) {
    const { mutate, isPending, isError, error } = useFriendActions();
    const staticLabel =
        user.relation === "friend" || user.relation === "sent"
            ? STATIC_LABELS[user.relation]
            : null;

    return (
        <article className="flex flex-col gap-2 rounded-2xl bg-surface p-4">
            <div className="flex items-center gap-3">
                <Avatar name={user.name} src={user.avatarUrl} />

                <h3 className="min-w-0 flex-1 truncate font-semibold text-title">
                    {user.name}
                </h3>

                {staticLabel ? (
                    <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-foreground/70">
                        <FiCheck aria-hidden />
                        {staticLabel}
                    </span>
                ) : (
                    <button
                        type="button"
                        disabled={isPending}
                        onClick={() =>
                            mutate({
                                action:
                                    user.relation === "received"
                                        ? "accept"
                                        : "request",
                                uid: user.uid,
                            })
                        }
                        className="flex shrink-0 items-center gap-1 rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-on-primary disabled:opacity-60"
                    >
                        <FiUserPlus aria-hidden />
                        {user.relation === "received" ? "Aceitar" : "Adicionar"}
                    </button>
                )}
            </div>

            {isError && (
                <p role="alert" className="text-xs text-danger">
                    {apiErrorMessage(
                        error,
                        "Não foi possível enviar o pedido.",
                    )}
                </p>
            )}
        </article>
    );
}
