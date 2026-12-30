// Cores que a pessoa pode escolher para o Codly: simples (uma cor) e especiais (mistura de duas, cada uma com um tema diferente).
import type { ColorTheme } from "@/types/settings";

export const COLOR_OPTIONS: {
    value: ColorTheme;
    label: string;
    swatch: string;
    group: "simples" | "especial";
}[] = [
    {
        value: "purple",
        label: "Roxo",
        swatch: "bg-swatch-purple",
        group: "simples",
    },
    {
        value: "blue",
        label: "Azul",
        swatch: "bg-swatch-blue",
        group: "simples",
    },
    {
        value: "green",
        label: "Verde",
        swatch: "bg-swatch-green",
        group: "simples",
    },
    {
        value: "gray",
        label: "Cinza",
        swatch: "bg-swatch-gray",
        group: "simples",
    },
    {
        value: "yellow",
        label: "Amarelo",
        swatch: "bg-swatch-yellow",
        group: "simples",
    },
    {
        value: "cyberpunk",
        label: "Cyberpunk",
        swatch: "swatch-gradient-cyberpunk",
        group: "especial",
    },
    {
        value: "reino",
        label: "Reino",
        swatch: "swatch-gradient-reino",
        group: "especial",
    },
    {
        value: "aurora",
        label: "Aurora",
        swatch: "swatch-gradient-aurora",
        group: "especial",
    },
    {
        value: "floresta",
        label: "Floresta",
        swatch: "swatch-gradient-floresta",
        group: "especial",
    },
    {
        value: "inferno",
        label: "Inferno",
        swatch: "swatch-gradient-inferno",
        group: "especial",
    },
];
