// Lista das duplas com os amigos, ou o aviso de que ainda não há amigos.
"use client";

import { FiUsers } from "react-icons/fi";
import { DuoCard } from "@/components/friends/components/DuoCard";
import { useDuos } from "@/components/friends/hooks/useDuos";
import { EmptyState } from "@/components/ui/display/EmptyState";

export function DuosSection() {
    const { data, isLoading, isError } = useDuos();

    if (isLoading) {
        return (
            <output className="block text-sm text-foreground/70">
                Carregando...
            </output>
        );
    }

    if (isError || !data) {
        return (
            <p role="alert" className="text-sm text-danger">
                Não foi possível carregar suas duplas.
            </p>
        );
    }

    if (data.length === 0) {
        return (
            <EmptyState
                icon={<FiUsers />}
                title="Nenhuma dupla ainda"
                description="Adicione amigos para manter uma sequência juntos e cumprir missões."
            />
        );
    }

    return (
        <div className="flex flex-col gap-3 md:grid md:grid-cols-2">
            {data.map((duo) => (
                <DuoCard key={duo.friendId} duo={duo} />
            ))}
        </div>
    );
}
