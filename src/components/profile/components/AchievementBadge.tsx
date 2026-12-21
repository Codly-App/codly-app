// Medalha de uma conquista, mostrada colorida ou bloqueada.
import clsx from "clsx";
import { FiAward, FiLock } from "react-icons/fi";
import type { AchievementStatus } from "@/types/summary";

interface AchievementBadgeProps {
    readonly achievement: AchievementStatus;
}

export function AchievementBadge({ achievement }: AchievementBadgeProps) {
    const { title, description, unlocked } = achievement;

    return (
        <li
            className={clsx(
                "flex items-center gap-3 rounded-2xl p-3",
                unlocked ? "bg-selection" : "bg-surface opacity-60",
            )}
        >
            <span
                aria-hidden
                className={clsx(
                    "flex size-10 shrink-0 items-center justify-center rounded-full text-xl",
                    unlocked
                        ? "bg-primary text-on-primary"
                        : "bg-background text-foreground/50",
                )}
            >
                {unlocked ? <FiAward /> : <FiLock />}
            </span>
            <div className="min-w-0">
                <p className="font-semibold text-title">{title}</p>
                <p className="text-xs text-foreground/70">{description}</p>
            </div>
        </li>
    );
}
