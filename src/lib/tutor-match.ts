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

function baseWords(text: string) {
    return normalizeText(text)
        .split(/[^a-z0-9]+/)
        .filter(Boolean);
}

function tokenize(text: string) {
    return baseWords(text)
        .filter((word) => word.length > 2 && !STOPWORDS.has(word))
        .map(stem);
}

// Um título curto como "if" ou "E e OU" só tem palavras de ligação ou siglas
// de 1-2 letras: o filtro normal apagaria o título inteiro. Nesse caso, guarda
// as palavras sem filtrar, para o título continuar com algo para buscar.
function tokenizeTitle(text: string) {
    const strict = tokenize(text);

    return strict.length > 0 ? strict : baseWords(text).map(stem);
}

function buildIndex(chunks: TutorChunk[]) {
    const docs = chunks.map((chunk) => ({
        chunk,
        titleWords: new Set(tokenizeTitle(chunk.title)),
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
// Garante que perguntar o título de uma lição (ex.: tocar num tópico sugerido)
// sempre acha a lição certa, mesmo quando o radical de outra palavra colide
// (ex.: "Limites" e "Limite" viram o mesmo radical).
const EXACT_TITLE_BONUS = 1000;

export interface TutorMatch {
    chunk: TutorChunk;
    score: number;
}

export function matchChunks(
    question: string,
    chunks: TutorChunk[],
): TutorMatch[] {
    const { docs, idf } = buildIndex(chunks);
    const normalizedQuestion = normalizeText(question).trim();
    let questionWords = [...new Set(tokenize(question))];

    // Pergunta só com palavras de ligação ou siglas curtas (ex.: "if", "E e OU"):
    // sem isso, a busca ficaria sem nenhuma palavra para comparar.
    if (questionWords.length === 0) {
        questionWords = [...new Set(baseWords(question).map(stem))];
    }

    // Título só com símbolos (ex.: "&&", "||") não vira nenhuma palavra:
    // sem essa checagem, perguntar o título exato não acharia nada.
    const hasExactTitle = docs.some(
        (doc) => normalizeText(doc.chunk.title).trim() === normalizedQuestion,
    );

    if (questionWords.length === 0 && !hasExactTitle) return [];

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
        const exactTitle =
            normalizeText(doc.chunk.title).trim() === normalizedQuestion;
        const score =
            keywordScore +
            titleCoverage * TITLE_COVERAGE_BONUS +
            (exactTitle ? EXACT_TITLE_BONUS : 0);

        return { chunk: doc.chunk, score };
    });

    return scored
        .filter((item) => item.score > 0)
        .sort((a, b) => b.score - a.score);
}
