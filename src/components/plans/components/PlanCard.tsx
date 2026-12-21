// Cartão de um plano, com preço, vantagens e o botão de assinar desligado.
import clsx from "clsx";
import { FiCheck } from "react-icons/fi";
import type { PlanInfo } from "@/components/plans/data/plans-data";

interface PlanCardProps {
    readonly plan: PlanInfo;
    readonly current: boolean;
}

export function PlanCard({ plan, current }: PlanCardProps) {
    const isPro = plan.id === "pro";

    return (
        <article
            className={clsx(
                "flex flex-col gap-4 rounded-3xl p-5",
                isPro ? "bg-primary text-on-primary" : "bg-surface",
            )}
        >
            <header className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                    <h2
                        className={clsx(
                            "text-xl font-extrabold",
                            !isPro && "text-title",
                        )}
                    >
                        {plan.name}
                    </h2>
                    {current && (
                        <span className="rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary-strong dark:text-title">
                            Seu plano
                        </span>
                    )}
                </div>
                <p
                    className={clsx(
                        "text-sm",
                        isPro ? "opacity-90" : "text-foreground/70",
                    )}
                >
                    {plan.description}
                </p>
            </header>

            <ul className="flex flex-col gap-2">
                {plan.features.map((feature) => (
                    <li
                        key={feature}
                        className="flex items-start gap-2 text-sm"
                    >
                        <FiCheck aria-hidden className="mt-0.5 shrink-0" />
                        {feature}
                    </li>
                ))}
            </ul>

            {isPro && !current && (
                <button
                    type="button"
                    disabled
                    className="rounded-2xl bg-on-primary py-3 font-semibold text-primary-strong opacity-70"
                >
                    Assinatura em breve
                </button>
            )}
        </article>
    );
}
