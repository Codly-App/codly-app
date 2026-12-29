// Tela de amigos: junta o cabeçalho, a busca, os pedidos e a lista de amigos.
"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { DuosSection } from "@/components/friends/sections/DuosSection";
import { FriendsHeader } from "@/components/friends/sections/FriendsHeader";
import { FriendsListSection } from "@/components/friends/sections/FriendsListSection";
import { RequestsSection } from "@/components/friends/sections/RequestsSection";
import { SearchSection } from "@/components/friends/sections/SearchSection";
import type { FriendsTab } from "@/components/friends/types";
import { SegmentedControl } from "@/components/ui/buttons/SegmentedControl";
import { AppShell } from "@/components/ui/navigation/AppShell";
import { useFriends } from "@/hooks/useFriends";

export function FriendsMain() {
    const searchParams = useSearchParams();
    const initialTab: FriendsTab =
        searchParams.get("tab") === "requests" ? "requests" : "friends";
    const [tab, setTab] = useState<FriendsTab>(initialTab);
    const { data, isLoading, isError } = useFriends();

    const pending = data?.received.length ?? 0;

    return (
        <AppShell>
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
                <FriendsHeader />

                <SegmentedControl
                    label="Seção de amigos"
                    value={tab}
                    onChange={setTab}
                    options={[
                        { value: "friends", label: "Amigos" },
                        { value: "duos", label: "Duplas" },
                        {
                            value: "requests",
                            label:
                                pending > 0
                                    ? `Pedidos (${pending})`
                                    : "Pedidos",
                        },
                        { value: "search", label: "Buscar" },
                    ]}
                />

                {tab === "search" && <SearchSection />}
                {tab === "duos" && <DuosSection />}

                {(tab === "friends" || tab === "requests") && isLoading && (
                    <output className="block text-sm text-foreground/70">
                        Carregando...
                    </output>
                )}

                {(tab === "friends" || tab === "requests") && isError && (
                    <p role="alert" className="text-sm text-danger">
                        Não foi possível carregar seus amigos.
                    </p>
                )}

                {tab === "friends" && data && (
                    <FriendsListSection friends={data.friends} />
                )}

                {tab === "requests" && data && (
                    <RequestsSection
                        received={data.received}
                        sent={data.sent}
                    />
                )}
            </div>
        </AppShell>
    );
}
