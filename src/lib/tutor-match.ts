// Acha, no material do curso, o trecho mais parecido com a pergunta digitada,
// comparando palavras em comum. Sem IA: é só busca por palavra-chave.

import type { TutorChunk } from "@/components/tutor/types";
import { normalizeText } from "@/lib/normalize-text";

const STOPWORDS = new Set([
    "o",
    "a",
    "os",
    "as",
    "um",
    "uma",
    "uns",
    "umas",
    "de",
    "do",
    "da",
    "dos",
    "das",
    "em",
    "no",
    "na",
    "nos",
    "nas",
    "para",
    "por",
    "com",
    "sem",
    "que",
    "qual",
    "quais",
    "como",
    "quando",
    "onde",
    "porque",
    "pq",
    "e",
    "ou",
    "mas",
    "se",
    "eh",
    "sao",
    "foi",
    "ser",
    "tem",
    "ter",
    "vai",
    "vou",
    "minha",
    "meu",
    "sua",
    "seu",
    "isso",
    "esse",
    "essa",
    "este",
    "esta",
    "me",
    "voce",
    "oque",
    "quero",
    "gostaria",
    "entender",
    "sobre",
]);

function tokenize(text: string) {
    return normalizeText(text)
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length > 2 && !STOPWORDS.has(word));
}

export interface TutorMatch {
    chunk: TutorChunk;
    score: number;
}

export function matchChunks(
    question: string,
    chunks: TutorChunk[],
): TutorMatch[] {
    const questionWords = [...new Set(tokenize(question))];

    if (questionWords.length === 0) return [];

    const scored = chunks.map((chunk) => {
        const titleWords = tokenize(chunk.title);
        const textWords = tokenize(chunk.text);

        const score = questionWords.reduce((total, word) => {
            const inTitle = titleWords.includes(word);
            const inText = textWords.includes(word);

            return total + (inTitle ? 2 : 0) + (inText ? 1 : 0);
        }, 0);

        return { chunk, score };
    });

    return scored
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score);
}
