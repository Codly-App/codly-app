import type { Exercise } from "@/components/lessons/types";

/** Texto da resposta certa, mostrado quando o aluno erra. */
export function correctAnswerText(exercise: Exercise): string {
    if (exercise.kind === "choice") return exercise.options[0];
    if (exercise.kind === "code") return exercise.blanks.join(", ");

    if (exercise.kind === "match") {
        return exercise.pairs
            .map((pair) => `${pair.left} → ${pair.right}`)
            .join(" · ");
    }
    if (exercise.kind === "bug") {
        return `linha ${exercise.bugIndex + 1}: ${exercise.fix}`;
    }

    return exercise.items.join(" ");
}
