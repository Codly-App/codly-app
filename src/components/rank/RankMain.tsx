"use client";

import { useState } from "react";
import { RankList } from "@/components/rank/sections/RankList";
import type { RankingScope } from "@/components/rank/types";
import { SegmentedControl } from "@/components/ui/buttons/SegmentedControl";
import { AppShell } from "@/components/ui/navigation/AppShell";
import { useRanking } from "@/hooks/useRanking";

export function RankMain() {
    const [scope, setScope] = useState<RankingScope>("friends");
    const { data, isLoading, isError } = useRanking(scope);

    return (
        <AppShell>
            <div className="mx-auto flex w-full max-w-3xl flex-col gap-5">
                <header className="space-y-2">
                    <h1 className="text-2xl font-bold text-title">Ranking</h1>
                    <p className="text-sm text-foreground/70">
                        Veja quem mais ganhou XP. Só aparece quem deixou o
                        ranking ligado nas configurações de privacidade.
                    </p>
                </header>

                <SegmentedControl
                    label="Tipo de ranking"
                    value={scope}
                    onChange={setScope}
                    options={[
                        { value: "friends", label: "Amigos" },
                        { value: "all", label: "Geral" },
                    ]}
                />

                {isLoading && (
                    <output className="block text-sm text-foreground/70">
                        Carregando o ranking...
                    </output>
                )}

                {isError && (
                    <p role="alert" className="text-sm text-danger">
                        Não foi possível carregar o ranking.
                    </p>
                )}

                {data && <RankList ranking={data} />}
            </div>
        </AppShell>
    );
}
