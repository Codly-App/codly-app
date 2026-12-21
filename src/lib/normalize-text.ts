// Deixa o texto sem acentos e em minúsculas, para comparar buscas.
export function normalizeText(value: string) {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}
