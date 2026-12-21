// Bloco com os pedidos de amizade, ou aviso quando não há pedidos.
import { FiInbox } from "react-icons/fi";
import { RequestCard } from "@/components/friends/components/RequestCard";
import type { PublicUser } from "@/components/friends/types";
import { EmptyState } from "@/components/ui/display/EmptyState";

interface RequestsSectionProps {
    readonly received: PublicUser[];
    readonly sent: PublicUser[];
}

export function RequestsSection({ received, sent }: RequestsSectionProps) {
    if (received.length === 0 && sent.length === 0) {
        return (
            <EmptyState
                icon={<FiInbox />}
                title="Nenhum pedido por aqui"
                description="Os pedidos de amizade que você enviar ou receber aparecem nesta aba."
            />
        );
    }

    return (
        <div className="flex flex-col gap-5">
            {received.length > 0 && (
                <section className="flex flex-col gap-3">
                    <h2 className="font-semibold text-title">Recebidos</h2>
                    {received.map((user) => (
                        <RequestCard
                            key={user.uid}
                            user={user}
                            kind="received"
                        />
                    ))}
                </section>
            )}
            {sent.length > 0 && (
                <section className="flex flex-col gap-3">
                    <h2 className="font-semibold text-title">Enviados</h2>
                    {sent.map((user) => (
                        <RequestCard key={user.uid} user={user} kind="sent" />
                    ))}
                </section>
            )}
        </div>
    );
}
