// Bloco de busca de pessoas para adicionar como amigas.
"use client";

import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { UserResultCard } from "@/components/friends/components/UserResultCard";
import { SearchInput } from "@/components/ui/buttons/SearchInput";
import { EmptyState } from "@/components/ui/display/EmptyState";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useUserSearch } from "@/hooks/useUserSearch";

export function SearchSection() {
    const [text, setText] = useState("");
    const term = useDebouncedValue(text.trim());
    const { data, isFetching, isError } = useUserSearch(term);

    return (
        <section aria-label="Buscar pessoas" className="flex flex-col gap-4">
            <SearchInput
                label="Buscar pessoas"
                value={text}
                onChange={setText}
                placeholder="Digite um nome ou o código de uma pessoa"
            />

            {term.length < 2 && (
                <EmptyState
                    icon={<FiSearch />}
                    title="Encontre pessoas"
                    description="Digite pelo menos 2 letras do nome, ou o código exato da pessoa."
                />
            )}

            {isError && (
                <p role="alert" className="text-sm text-danger">
                    Não foi possível buscar agora. Tente de novo.
                </p>
            )}

            {term.length >= 2 && isFetching && !data && (
                <output className="block text-sm text-foreground/70">
                    Buscando...
                </output>
            )}

            {term.length >= 2 && data?.length === 0 && (
                <EmptyState
                    icon={<FiSearch />}
                    title="Ninguém encontrado"
                    description="Confira o nome e tente de novo."
                />
            )}

            <div className="flex flex-col gap-3 md:grid md:grid-cols-2">
                {term.length >= 2 &&
                    data?.map((user) => (
                        <UserResultCard key={user.uid} user={user} />
                    ))}
            </div>
        </section>
    );
}
