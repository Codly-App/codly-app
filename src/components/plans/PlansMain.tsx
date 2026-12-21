// Tela de planos: mostra o plano gratuito e o Pro lado a lado.
"use client";

import { PlanCard } from "@/components/plans/components/PlanCard";
import { PLANS } from "@/components/plans/data/plans-data";
import { SubPageLayout } from "@/components/ui/navigation/SubPageLayout";
import { useSummary } from "@/hooks/useSummary";

export function PlansMain() {
    const { data } = useSummary();

    return (
        <SubPageLayout title="Planos" backHref="/profile">
            <p className="text-sm text-foreground/70">
                Compare os planos. O pagamento do Pro ainda está sendo preparado
                e será liberado em breve.
            </p>
            <div className="flex flex-col gap-4 md:grid md:grid-cols-2">
                {PLANS.map((plan) => (
                    <PlanCard
                        key={plan.id}
                        plan={plan}
                        current={data?.plan === plan.id}
                    />
                ))}
            </div>
        </SubPageLayout>
    );
}
