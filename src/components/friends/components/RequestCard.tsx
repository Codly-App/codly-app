// Cartão de um pedido de amizade, enviado ou recebido, com as ações possíveis.
"use client";

import type { PublicUser } from "@/components/friends/types";
import { Avatar } from "@/components/ui/display/Avatar";
import { useFriendActions } from "@/hooks/useFriendActions";

interface RequestCardProps {
    readonly user: PublicUser;
    readonly kind: "received" | "sent";
}

export function RequestCard({ user, kind }: RequestCardProps) {
    const { mutate, isPending } = useFriendActions();

    return (
        <article className="flex items-center gap-3 rounded-2xl bg-surface p-4">
            <Avatar name={user.name} src={user.avatarUrl} />

            <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold text-title">
                    {user.name}
                </h3>
                <p className="text-xs text-foreground/70">
                    {kind === "received"
                        ? "Quer ser sua amiga ou seu amigo"
                        : "Aguardando resposta"}
                </p>
            </div>

            {kind === "received" ? (
                <div className="flex shrink-0 gap-2">
                    <button
                        type="button"
                        disabled={isPending}
                        onClick={() =>
                            mutate({ action: "decline", uid: user.uid })
                        }
                        className="rounded-lg px-2 py-2 text-xs font-semibold text-danger disabled:opacity-60"
                    >
                        Recusar
                    </button>
                    <button
                        type="button"
                        disabled={isPending}
                        onClick={() =>
                            mutate({ action: "accept", uid: user.uid })
                        }
                        className="rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-on-primary disabled:opacity-60"
                    >
                        Aceitar
                    </button>
                </div>
            ) : (
                <button
                    type="button"
                    disabled={isPending}
                    onClick={() => mutate({ action: "remove", uid: user.uid })}
                    className="shrink-0 rounded-lg px-2 py-2 text-xs font-semibold text-danger disabled:opacity-60"
                >
                    Cancelar
                </button>
            )}
        </article>
    );
}
