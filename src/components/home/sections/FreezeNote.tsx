// Mostra quantos protetores de sequência o aluno tem.
import { FiShield } from "react-icons/fi";

interface FreezeNoteProps {
    readonly freezes: number;
}

export function FreezeNote({ freezes }: FreezeNoteProps) {
    return (
        <p className="flex items-center gap-2 rounded-2xl bg-surface p-3 text-xs text-foreground/70">
            <FiShield aria-hidden className="shrink-0 text-lg text-primary" />
            <span>
                <strong className="text-title">
                    Protetores de sequência: {freezes}.
                </strong>{" "}
                Cada um cobre um dia sem estudar. Você ganha outro a cada 7 dias
                seguidos.
            </span>
        </p>
    );
}
