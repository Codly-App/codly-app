// Monta o texto que o professor lê em uma página da explicação (o código fica só na tela).
import type { TheoryPage } from "@/components/lessons/types";

export function narrationText(page: TheoryPage) {
    const example = page.code || page.query || page.html;

    return [
        `${page.title}.`,
        page.text,
        example ? "Veja o exemplo na tela." : "",
    ].join("\n");
}
