// Um item do sininho: pedido de amizade recebido, com o botão de limpar.
"use client";

import { FiX } from "react-icons/fi";
import type { PublicUser } from "@/components/friends/types";
import { Avatar } from "@/components/ui/display/Avatar";

interface NotificationItemProps {
    readonly user: PublicUser;
    readonly onOpen: () => void;
    readonly onClear: () => void;
}

export function NotificationItem({
    user,
    onOpen,
    onClear,
}: NotificationItemProps) {
    return (
        <div className="flex items-center gap-2 rounded-xl p-2 transition hover:bg-selection">
            <button
                type="button"
                onClick={onOpen}
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
            >
                <Avatar name={user.name} src={user.avatarUrl} />
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-title">
                        {user.name}
                    </p>
                    <p className="text-xs text-foreground/70">
                        Quer ser sua amiga ou seu amigo
                    </p>
                </div>
            </button>

            <button
                type="button"
                aria-label="Limpar notificação"
                title="Limpar"
                onClick={onClear}
                className="shrink-0 rounded-full p-2 text-foreground/70 transition active:scale-95"
            >
                <FiX aria-hidden />
            </button>
        </div>
    );
}
