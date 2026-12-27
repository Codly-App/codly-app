// Regras que o conteúdo de uma lição precisa cumprir: os 8 tipos de exercício e seus campos.
// Vale tanto para os arquivos JSON do app quanto para o que chega da API.
import { z } from "zod";
import { DATASETS } from "@/components/lessons/data/datasets";
import type { BugExercise, CodeExercise } from "@/components/lessons/types";

const choiceSchema = z.object({
    kind: z.literal("choice"),
    prompt: z.string().min(1),
    code: z.string().optional(),
    options: z.array(z.string().min(1)).min(2),
    explanation: z.string().min(1),
});

const codeSchema = z
    .object({
        kind: z.literal("code"),
        prompt: z.string().min(1),
        template: z.string().includes("___"),
        blanks: z.array(z.string().min(1)).min(1),
        extra: z.array(z.string()).default([]),
        explanation: z.string().min(1),
    })
    .transform(
        ({ template, blanks, extra, ...rest }): CodeExercise => ({
            ...rest,
            parts: template.split("___"),
            blanks,
            options: [...blanks, ...extra],
        }),
    )
    .refine(
        (item) => item.parts.length === item.blanks.length + 1,
        "As lacunas não batem com as palavras.",
    );

const orderSchema = z.object({
    kind: z.literal("order"),
    prompt: z.string().min(1),
    items: z
        .array(z.string().min(1))
        .min(2)
        .refine(
            (items) => new Set(items).size === items.length,
            "Itens repetidos.",
        ),
    explanation: z.string().min(1),
});

const matchSchema = z.object({
    kind: z.literal("match"),
    prompt: z.string().min(1),
    pairs: z
        .array(z.object({ left: z.string().min(1), right: z.string().min(1) }))
        .min(2)
        .max(5)
        .refine(
            (pairs) =>
                new Set(pairs.map((pair) => pair.right)).size === pairs.length,
            "Respostas repetidas.",
        ),
    explanation: z.string().min(1),
});

const bugSchema = z
    .object({
        kind: z.literal("bug"),
        prompt: z.string().min(1),
        lines: z.array(z.string().min(1)).min(2),
        bug: z.number().int().min(1),
        fix: z.string().min(1),
        explanation: z.string().min(1),
    })
    .refine((item) => item.bug <= item.lines.length, "Linha fora do código.")
    .transform(
        ({ bug, ...rest }): BugExercise => ({ ...rest, bugIndex: bug - 1 }),
    );

const querySchema = z.object({
    kind: z.literal("query"),
    prompt: z.string().min(1),
    dataset: z
        .string()
        .refine((name) => name in DATASETS, "Banco de exemplo desconhecido."),
    starter: z.string().default(""),
    solution: z.string().min(1),
    ordered: z.boolean().default(false),
    hint: z.string().min(1),
    explanation: z.string().min(1),
});

const scriptSchema = z.object({
    kind: z.literal("script"),
    language: z.enum(["javascript", "python"]),
    prompt: z.string().min(1),
    starter: z.string().default(""),
    solution: z.string().min(1),
    hint: z.string().min(1),
    explanation: z.string().min(1),
});

const pageSchema = z.object({
    kind: z.literal("page"),
    prompt: z.string().min(1),
    starter: z.string().default(""),
    solution: z.string().min(1),
    checks: z
        .array(
            z.object({
                label: z.string().min(1),
                selector: z.string().min(1),
                property: z.string().min(1).optional(),
                text: z.boolean().optional(),
            }),
        )
        .min(1),
    hint: z.string().min(1),
    explanation: z.string().min(1),
});

const theoryPageSchema = z.object({
    title: z.string().min(1),
    text: z.string().min(1),
    code: z.string().min(1).optional(),
    query: z.string().min(1).optional(),
    output: z.string().min(1).optional(),
    html: z.string().min(1).optional(),
});

export const lessonSchema = z.object({
    id: z.string().min(1),
    intro: z.string().min(1),
    theory: z.array(theoryPageSchema).min(1).optional(),
    exercises: z
        .array(
            z.union([
                choiceSchema,
                codeSchema,
                orderSchema,
                matchSchema,
                bugSchema,
                querySchema,
                scriptSchema,
                pageSchema,
            ]),
        )
        .min(1),
});

export const lessonListSchema = z.array(lessonSchema);
