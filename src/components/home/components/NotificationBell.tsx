// Sininho da tela inicial: abre um painel com os pedidos de amizade recebidos.
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiBell, FiInbox } from "react-icons/fi";
import { NotificationItem } from "@/components/home/components/NotificationItem";
import { useDismissedNotifications } from "@/components/home/hooks/useDismissedNotifications";
import { IconButton } from "@/components/ui/buttons/IconButton";
import { EmptyState } from "@/components/ui/display/EmptyState";
import { useFriends } from "@/hooks/useFriends";

export function NotificationBell() {
    const router = useRouter();
    const panelRef = useRef<HTMLDivElement>(null);
    const [open, setOpen] = useState(false);
    const { data } = useFriends();
    const { dismissed, dismiss, dismissAll } = useDismissedNotifications();

    const notifications = (data?.received ?? []).filter(
        (user) => !dismissed.includes(user.uid),
    );

    useEffect(() => {
        if (!open) return;

        function onClickOutside(event: MouseEvent) {
            if (!panelRef.current?.contains(event.target as Node)) {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", onClickOutside);
        return () => document.removeEventListener("mousedown", onClickOutside);
    }, [open]);

    function openRequest(uid: string) {
        dismiss(uid);
        setOpen(false);
        router.push("/friends?tab=requests");
    }

    return (
        <div ref={panelRef} className="relative">
            <IconButton
                icon={<FiBell />}
                label="Notificações"
                badge={notifications.length > 0}
                onClick={() => setOpen((current) => !current)}
            />

            {open && (
                <div className="absolute right-0 top-full z-20 mt-2 w-80 max-w-[90vw] rounded-2xl bg-surface p-3 shadow-lg shadow-primary/10">
                    <div className="flex items-center justify-between gap-2 px-1 pb-2">
                        <h2 className="font-semibold text-title">
                            Notificações
                        </h2>
                        {notifications.length > 0 && (
                            <button
                                type="button"
                                onClick={() =>
                                    dismissAll(
                                        notifications.map((user) => user.uid),
                                    )
                                }
                                className="text-xs font-semibold text-primary"
                            >
                                Limpar todas
                            </button>
                        )}
                    </div>

                    {notifications.length === 0 ? (
                        <EmptyState
                            icon={<FiInbox />}
                            title="Nenhuma notificação"
                            description="Pedidos de amizade aparecem aqui."
                        />
                    ) : (
                        <div className="flex max-h-80 flex-col gap-1 overflow-y-auto">
                            {notifications.map((user) => (
                                <NotificationItem
                                    key={user.uid}
                                    user={user}
                                    onOpen={() => openRequest(user.uid)}
                                    onClear={() => dismiss(user.uid)}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
