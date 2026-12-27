// Cartão de uma dupla: dias seguidos juntos, quem já estudou hoje e a missão da semana.
import type { Duo } from "@/components/friends/hooks/useDuos";
import { Avatar } from "@/components/ui/display/Avatar";
import { ProgressBar } from "@/components/ui/display/ProgressBar";
import { StreakIcon } from "@/components/ui/display/StreakIcon";

interface DuoCardProps {
    readonly duo: Duo;
}

export function DuoCard({ duo }: DuoCardProps) {
    const { quest } = duo;
    const total = quest.mine + quest.theirs;
    const friendToday = duo.friendStudiedToday ? "já estudou" : "falta";

    return (
        <article className="flex flex-col gap-3 rounded-2xl bg-surface p-4">
            <div className="flex items-center gap-3">
                <Avatar name={duo.name} src={duo.avatarUrl} />
                <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold text-title">
                        {duo.name}
                    </h3>
                    <p className="text-xs text-foreground/70">
                        Hoje: você {duo.studiedToday ? "já estudou" : "falta"}
                        {duo.friendStudiedToday !== null &&
                            ` · ${duo.name} ${friendToday}`}
                    </p>
                </div>
                {duo.streak !== null && (
                    <p className="flex items-center gap-1 font-bold text-title">
                        <StreakIcon streak={duo.streak} />
                        {duo.streak}
                    </p>
                )}
            </div>
            <p className="text-sm text-foreground">{quest.title}</p>
            <ProgressBar
                value={(total / quest.target) * 100}
                label={quest.title}
            />
            <p className="text-xs text-foreground/70">
                {quest.completed
                    ? `Missão cumprida: ${quest.reward} XP para cada um.`
                    : `${total} de ${quest.target} (você ${quest.mine}, ${duo.name} ${quest.theirs}) · vale ${quest.reward} XP para cada um`}
            </p>
        </article>
    );
}
