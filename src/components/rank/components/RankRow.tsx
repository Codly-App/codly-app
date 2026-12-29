// Linha do ranking: posição, foto, nome e XP de uma pessoa.
import clsx from "clsx";
import type { RankingEntry } from "@/components/rank/types";
import { Avatar } from "@/components/ui/display/Avatar";

interface RankRowProps {
    readonly entry: RankingEntry;
}

export function RankRow({ entry }: RankRowProps) {
    return (
        <li
            className={clsx(
                "flex items-center gap-3 rounded-2xl p-3",
                entry.isMe ? "bg-selection ring-2 ring-primary" : "bg-surface",
            )}
        >
            <span
                className={clsx(
                    "w-8 shrink-0 text-center text-lg font-extrabold",
                    entry.rank <= 3 ? "text-primary" : "text-foreground/70",
                )}
            >
                {entry.rank}
            </span>
            <Avatar
                name={entry.name}
                src={entry.avatarUrl}
                level={entry.level}
            />
            <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-title">
                    {entry.name}
                    {entry.isMe && " (você)"}
                </p>
                <p className="text-xs text-foreground/70">
                    Nível {entry.level}
                </p>
            </div>
            <span className="shrink-0 font-bold text-primary-strong dark:text-title">
                {entry.xp} XP
            </span>
        </li>
    );
}
