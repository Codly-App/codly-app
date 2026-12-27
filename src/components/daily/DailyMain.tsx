// Tela do desafio diário: o desafio (ou o aviso de resolvido) e o ranking de hoje.
"use client";

import { useDaily } from "@/components/daily/hooks/useDaily";
import { DailyChallenge } from "@/components/daily/sections/DailyChallenge";
import { DailyRanking } from "@/components/daily/sections/DailyRanking";
import { SubPageLayout } from "@/components/ui/navigation/SubPageLayout";

export function DailyMain() {
    const { data, isLoading, isError } = useDaily();

    return (
        <SubPageLayout title="Desafio do dia" backHref="/">
            {isLoading && (
                <output className="block text-sm text-foreground/70">
                    Carregando o desafio...
                </output>
            )}
            {isError && (
                <p role="alert" className="text-sm text-danger">
                    Não foi possível carregar o desafio. Ele precisa de
                    internet.
                </p>
            )}
            {data?.solved && (
                <output className="block rounded-2xl bg-success/10 p-4 font-semibold text-success">
                    Desafio de hoje resolvido! Volte amanhã para o próximo.
                </output>
            )}
            {data && !data.solved && (
                <DailyChallenge key={data.day} daily={data} />
            )}
            {data && <DailyRanking daily={data} />}
        </SubPageLayout>
    );
}
