// Cores que a pessoa pode escolher para o Codly, com a classe da amostra de cada uma.
import type { ColorTheme } from "@/types/settings";

export const COLOR_OPTIONS: {
    value: ColorTheme;
    label: string;
    swatch: string;
}[] = [
    { value: "purple", label: "Roxo", swatch: "bg-swatch-purple" },
    { value: "blue", label: "Azul", swatch: "bg-swatch-blue" },
    { value: "green", label: "Verde", swatch: "bg-swatch-green" },
    { value: "gray", label: "Cinza", swatch: "bg-swatch-gray" },
    { value: "yellow", label: "Amarelo", swatch: "bg-swatch-yellow" },
];
