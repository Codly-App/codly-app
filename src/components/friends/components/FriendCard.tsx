// Cartão de um amigo na lista: mostra foto, nome, nível, XP e o que ele deixou visível.
// Tem o botão para desfazer a amizade, com confirmação antes de remover.
"use client";

import { useState } from "react";
import type { Friend } from "@/components/friends/types";
import { Avatar } from "@/components/ui/display/Avatar";
import { useFriendActions } from "@/hooks/useFriendActions";
import { relativeTime } from "@/lib/relative-time";

interface FriendCardProps {
    readonly friend: Friend;
}

export function FriendCard({ friend }: FriendCardProps) {
    const [confirming, setConfirming] = useState(false);
    const { mutate, isPending } = useFriendActions();

    const details = [
        `Nível ${friend.level}`,
        `${friend.xp} XP`,
        `${friend.weeklyXp} XP na semana`,
        friend.streak !== null && `${friend.streak} dias seguidos`,
        friend.currentCourse && `Estudando ${friend.currentCourse}`,
        !friend.online &&
            friend.lastSeenAt &&
            `Visto ${relativeTime(friend.lastSeenAt)}`,
    ].filter(Boolean);

    return (
        <article className="flex items-center gap-3 rounded-2xl bg-surface p-4">
            <div className="relative shrink-0">
                <Avatar
                    name={friend.name}
                    src={friend.avatarUrl}
                    level={friend.level}
                />
                {friend.online && (
                    <span
                        role="img"
                        aria-label="Online agora"
                        className="absolute right-0 bottom-0 size-3 rounded-full border-2 border-surface bg-success"
                    />
                )}
            </div>

            <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold text-title">
                    {friend.name}
                </h3>
                <p className="truncate text-xs text-foreground/70">
                    {details.join(" · ")}
                </p>
            </div>

            {confirming ? (
                <div className="flex shrink-0 gap-2">
                    <button
                        type="button"
                        onClick={() => setConfirming(false)}
                        className="rounded-lg px-2 py-2 text-xs font-semibold text-title"
                    >
                        Cancelar
                    </button>
                    <button
                        type="button"
                        disabled={isPending}
                        onClick={() =>
                            mutate({ action: "remove", uid: friend.uid })
                        }
                        className="rounded-lg bg-danger px-3 py-2 text-xs font-semibold text-on-primary disabled:opacity-60"
                    >
                        Remover
                    </button>
                </div>
            ) : (
                <button
                    type="button"
                    onClick={() => setConfirming(true)}
                    className="shrink-0 rounded-lg px-2 py-2 text-xs font-semibold text-danger"
                >
                    Desfazer
                </button>
            )}
        </article>
    );
}
