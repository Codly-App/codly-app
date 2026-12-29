// Bloco com todas as conquistas da pessoa.
import { AchievementBadge } from "@/components/profile/components/AchievementBadge";
import type { AchievementStatus } from "@/types/summary";

interface ProfileAchievementsProps {
    readonly achievements: AchievementStatus[];
    readonly userName: string;
}

export function ProfileAchievements({
    achievements,
    userName,
}: ProfileAchievementsProps) {
    const unlocked = achievements.filter((item) => item.unlocked).length;

    return (
        <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-title">Conquistas</h2>
                <span className="text-sm text-foreground/70">
                    {unlocked} de {achievements.length}
                </span>
            </div>
            <ul className="flex flex-col gap-2 md:grid md:grid-cols-2">
                {achievements.map((item) => (
                    <AchievementBadge
                        key={item.id}
                        achievement={item}
                        userName={userName}
                    />
                ))}
            </ul>
        </section>
    );
}
