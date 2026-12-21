// Tipos da lição: os cinco tipos de exercício e o conteúdo completo.
export interface ChoiceExercise {
    kind: "choice";
    prompt: string;
    code?: string;
    options: string[];
    explanation: string;
}

export interface CodeExercise {
    kind: "code";
    prompt: string;
    parts: string[];
    blanks: string[];
    options: string[];
    explanation: string;
}

export interface OrderExercise {
    kind: "order";

    prompt: string;
    items: string[];
    explanation: string;
}

export interface MatchPair {
    left: string;
    right: string;
}

export interface MatchExercise {
    kind: "match";
    prompt: string;
    pairs: MatchPair[];
    explanation: string;
}

export interface BugExercise {
    kind: "bug";
    prompt: string;
    lines: string[];
    bugIndex: number;
    fix: string;
    explanation: string;
}

export type Exercise =
    | ChoiceExercise
    | CodeExercise
    | OrderExercise
    | MatchExercise
    | BugExercise;

export interface LessonContent {
    id: string;
    intro: string;
    exercises: Exercise[];
}

export interface ExerciseResult {
    ready: boolean;
    correct: boolean;
}

export interface ExerciseProps<T extends Exercise> {
    exercise: T;
    locked: boolean;
    onChange: (result: ExerciseResult) => void;
}

export type LessonPhase = "intro" | "exercise" | "result";

export interface BankItem {
    id: string;
    label: string;
}
