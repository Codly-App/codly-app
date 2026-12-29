// Acha, no material do curso, o trecho mais parecido com a pergunta digitada.
// Sem IA: busca por palavra-chave, dando mais peso a palavras raras no curso
// (uma palavra que aparece em quase toda lição, como "tabela", conta pouco;
// uma palavra rara, como "junção", conta muito) e à cobertura do título.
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
    "nao",
    "ja",
    "ainda",
    "muito",
    "bem",
    "mais",
    "menos",
    "cada",
    "todo",
    "toda",
    "todos",
    "todas",
]);

function stem(word: string) {
    if (word.length > 5 && word.endsWith("oes"))
        return `${word.slice(0, -3)}ao`;
    if (word.length > 4 && word.endsWith("s")) return word.slice(0, -1);

    return word;
}

function tokenize(text: string) {
    return normalizeText(text)
        .split(/[^a-z0-9]+/)
        .filter((word) => word.length > 2 && !STOPWORDS.has(word))
        .map(stem);
}

function buildIndex(chunks: TutorChunk[]) {
    const docs = chunks.map((chunk) => ({
        chunk,
        titleWords: new Set(tokenize(chunk.title)),
        textWords: new Set(tokenize(chunk.text)),
    }));

    const documentFrequency = new Map<string, number>();

    for (const doc of docs) {
        for (const word of new Set([...doc.titleWords, ...doc.textWords])) {
            documentFrequency.set(word, (documentFrequency.get(word) ?? 0) + 1);
        }
    }

    const total = docs.length;
    const idf = (word: string) =>
        Math.log((total + 1) / ((documentFrequency.get(word) ?? 0) + 1)) + 1;

    return { docs, idf };
}

const TITLE_COVERAGE_BONUS = 40;

export interface TutorMatch {
    chunk: TutorChunk;
    score: number;
}

export function matchChunks(
    question: string,
    chunks: TutorChunk[],
): TutorMatch[] {
    const { docs, idf } = buildIndex(chunks);
    const questionWords = [...new Set(tokenize(question))];

    if (questionWords.length === 0) return [];

    const scored = docs.map((doc) => {
        let keywordScore = 0;
        let matchedTitleWords = 0;

        for (const word of questionWords) {
            const weight = idf(word);
            const inTitle = doc.titleWords.has(word);
            const inText = doc.textWords.has(word);

            if (inTitle) {
                keywordScore += weight * 2;
                matchedTitleWords++;
            }
            if (inText) keywordScore += weight;
        }

        const titleCoverage = matchedTitleWords / (doc.titleWords.size || 1);
        const score = keywordScore + titleCoverage * TITLE_COVERAGE_BONUS;

        return { chunk: doc.chunk, score };
    });

    return scored
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score);
}
