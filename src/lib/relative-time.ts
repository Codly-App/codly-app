// Escreve uma data passada como "agora", "há 5 min", "há 3 h" ou "há 2 dias".
const STEPS: [limit: number, divisor: number, unit: string][] = [
    [60, 1, "seg"],
    [60 * 60, 60, "min"],
    [60 * 60 * 24, 60 * 60, "h"],
    [Number.POSITIVE_INFINITY, 60 * 60 * 24, "dias"],
];

export function relativeTime(iso: string) {
    const seconds = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);

    if (seconds < 60) return "agora";

    const [, divisor, unit] =
        STEPS.find(([limit]) => seconds < limit) ?? STEPS[STEPS.length - 1];

    return `há ${Math.floor(seconds / divisor)} ${unit}`;
}
