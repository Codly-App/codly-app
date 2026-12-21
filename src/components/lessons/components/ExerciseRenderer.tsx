// Escolhe qual tipo de exercício mostrar: múltipla escolha, lacunas, ordem, pares, bug ou escrever a consulta.
import { BugQuestion } from "@/components/lessons/components/BugQuestion";
import { ChoiceQuestion } from "@/components/lessons/components/ChoiceQuestion";
import { CodeQuestion } from "@/components/lessons/components/CodeQuestion";
import { MatchQuestion } from "@/components/lessons/components/MatchQuestion";
import { OrderQuestion } from "@/components/lessons/components/OrderQuestion";
import { PageQuestion } from "@/components/lessons/components/PageQuestion";
import { QueryQuestion } from "@/components/lessons/components/QueryQuestion";
import { ScriptQuestion } from "@/components/lessons/components/ScriptQuestion";
import type { Exercise, ExerciseProps } from "@/components/lessons/types";

export function ExerciseRenderer({
    exercise,
    locked,
    onChange,
}: ExerciseProps<Exercise>) {
    if (exercise.kind === "choice") {
        return (
            <ChoiceQuestion
                exercise={exercise}
                locked={locked}
                onChange={onChange}
            />
        );
    }

    if (exercise.kind === "code") {
        return (
            <CodeQuestion
                exercise={exercise}
                locked={locked}
                onChange={onChange}
            />
        );
    }

    if (exercise.kind === "match") {
        return (
            <MatchQuestion
                exercise={exercise}
                locked={locked}
                onChange={onChange}
            />
        );
    }

    if (exercise.kind === "bug") {
        return (
            <BugQuestion
                exercise={exercise}
                locked={locked}
                onChange={onChange}
            />
        );
    }

    if (exercise.kind === "query") {
        return (
            <QueryQuestion
                exercise={exercise}
                locked={locked}
                onChange={onChange}
            />
        );
    }

    if (exercise.kind === "script") {
        return (
            <ScriptQuestion
                exercise={exercise}
                locked={locked}
                onChange={onChange}
            />
        );
    }

    if (exercise.kind === "page") {
        return (
            <PageQuestion
                exercise={exercise}
                locked={locked}
                onChange={onChange}
            />
        );
    }

    return (
        <OrderQuestion
            exercise={exercise}
            locked={locked}
            onChange={onChange}
        />
    );
}
