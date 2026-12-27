// Uma linha do ranking do desafio de hoje.
import clsx from "clsx";
import type { DailyEntry } from "@/components/daily/hooks/useDaily";
import { Avatar } from "@/components/ui/display/Avatar";

interface DailyRowProps {
    readonly entry: DailyEntry;
}

export function DailyRow({ entry }: DailyRowProps) {
    return (
        <li
            className={clsx(
                "flex items-center gap-3 rounded-2xl p-3",
                entry.isMe ? "bg-selection" : "bg-surface",
            )}
        >
            <span className="w-6 text-center font-bold text-title">
                {entry.rank}
            </span>
            <Avatar name={entry.name} src={entry.avatarUrl} />
            <span className="min-w-0 flex-1 truncate font-semibold text-title">
                {entry.name}
            </span>
            <span className="text-xs text-foreground/70">
                {entry.attempts === 1
                    ? "de primeira"
                    : `${entry.attempts} tentativas`}
            </span>
        </li>
    );
}
