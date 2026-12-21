// Caixa com a saída de texto de um programa (o que ele imprimiu). Mostra "sem saída" se estiver vazia.
interface OutputBoxProps {
    readonly title: string;
    readonly text: string;
}

export function OutputBox({ title, text }: OutputBoxProps) {
    return (
        <section className="flex flex-col gap-1">
            <h3 className="text-xs font-semibold text-foreground/70">
                {title}
            </h3>
            <pre className="max-h-56 overflow-auto rounded-2xl bg-surface p-3 font-mono text-xs whitespace-pre-wrap text-foreground">
                {text === "" ? "(sem saída)" : text}
            </pre>
        </section>
    );
}
