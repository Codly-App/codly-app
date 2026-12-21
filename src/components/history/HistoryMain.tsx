// Tela do histórico de estudo: busca as lições concluídas na API e mostra a lista.
// Trata os três estados: carregando, erro e lista (ou vazio).
"use client";

import { HistoryList } from "@/components/history/sections/HistoryList";
import { SubPageLayout } from "@/components/ui/navigation/SubPageLayout";
import { useCourses } from "@/hooks/useCourses";
import { useHistory } from "@/hooks/useHistory";

export function HistoryMain() {
    const { data, isLoading, isError } = useHistory();
    const { data: courses } = useCourses();
    const courseTitles = Object.fromEntries(
        (courses ?? []).map((course) => [course.id, course.title]),
    );

    return (
        <SubPageLayout title="Histórico de estudo">
            {isLoading && (
                <output className="block text-sm text-foreground/70">
                    Carregando seu histórico...
                </output>
            )}
            {isError && (
                <p role="alert" className="text-sm text-danger">
                    Não foi possível carregar seu histórico.
                </p>
            )}
            {data && <HistoryList entries={data} courseTitles={courseTitles} />}
        </SubPageLayout>
    );
}
