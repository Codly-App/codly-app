// Lista as conquistas que o aluno acabou de ganhar ao concluir a lição.
import { FiAward } from "react-icons/fi";
import type { Achievement } from "@/types/summary";

interface NewAchievementsProps {
    readonly items: Achievement[];
}

export function NewAchievements({ items }: NewAchievementsProps) {
    return (
        <ul className="flex w-full flex-col gap-2">
            {items.map((item) => (
                <li
                    key={item.id}
                    className="flex items-center gap-2 rounded-2xl bg-selection p-3 text-left text-sm text-title"
                >
                    <FiAward aria-hidden className="shrink-0 text-primary" />
                    <span>
                        <strong>Nova conquista:</strong> {item.title}
                    </span>
                </li>
            ))}
        </ul>
    );
}
