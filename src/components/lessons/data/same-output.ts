// Compara duas saídas de texto, ignorando espaços no fim das linhas e linhas vazias no fim.
function clean(text: string) {
    const lines = text.split("\n").map((line) => line.trimEnd());

    while (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();

    return lines.join("\n");
}

export function sameOutput(actual: string, expected: string) {
    return clean(actual) === clean(expected);
}
