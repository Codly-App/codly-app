// Lista de conferência da página: cada regra aparece com ✔ quando passou e ✖ quando ainda não.
import clsx from "clsx";
import { FiCheckCircle, FiXCircle } from "react-icons/fi";
import type { PageRuleResult } from "@/lib/page-engine";

interface RuleListProps {
    readonly results: PageRuleResult[];
}

export function RuleList({ results }: RuleListProps) {
    return (
        <ul className="flex flex-col gap-1 rounded-2xl bg-surface p-3">
            {results.map((result) => (
                <li
                    key={result.label}
                    className={clsx(
                        "flex items-start gap-2 text-sm",
                        result.ok ? "text-success" : "text-foreground/70",
                    )}
                >
                    {result.ok ? (
                        <FiCheckCircle
                            aria-hidden
                            className="mt-0.5 shrink-0"
                        />
                    ) : (
                        <FiXCircle aria-hidden className="mt-0.5 shrink-0" />
                    )}
                    {result.label}
                </li>
            ))}
        </ul>
    );
}
