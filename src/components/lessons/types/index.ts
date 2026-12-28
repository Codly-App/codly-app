// Tipos da lição: os oito tipos de exercício e o conteúdo completo.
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

export interface QueryExercise {
    kind: "query";
    prompt: string;
    dataset: string;
    starter: string;
    solution: string;
    ordered: boolean;
    hint: string;
    explanation: string;
}

export interface ScriptExercise {
    kind: "script";
    language: "javascript" | "python";
    prompt: string;
    starter: string;
    solution: string;
    hint: string;
    explanation: string;
}

export interface PageCheck {
    label: string;
    selector: string;
    property?: string;
    text?: boolean;
}

export interface PageExercise {
    kind: "page";
    prompt: string;
    starter: string;
    solution: string;
    checks: PageCheck[];
    hint: string;
    explanation: string;
}

export type Exercise =
    | ChoiceExercise
    | CodeExercise
    | OrderExercise
    | MatchExercise
    | BugExercise
    | QueryExercise
    | ScriptExercise
    | PageExercise;

export interface TheoryPage {
    title: string;
    text: string;
    code?: string;
    query?: string;
    output?: string;
    html?: string;
}

export interface LessonContent {
    id: string;
    intro: string;
    theory?: TheoryPage[];
    exercises: Exercise[];
}

export type Answer = string | string[] | number | boolean;

export interface ExerciseResult {
    ready: boolean;
    correct: boolean;
    answer?: Answer;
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
