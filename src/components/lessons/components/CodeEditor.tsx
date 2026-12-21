// Caixa de texto para a pessoa escrever código (SQL, JavaScript, Python ou HTML), com fonte de código.
interface CodeEditorProps {
    readonly id: string;
    readonly label: string;
    readonly value: string;
    readonly readOnly: boolean;
    readonly onChange: (value: string) => void;
}

export function CodeEditor({
    id,
    label,
    value,
    readOnly,
    onChange,
}: CodeEditorProps) {
    return (
        <>
            <label htmlFor={id} className="text-sm text-foreground/70">
                {label}
            </label>
            <textarea
                id={id}
                value={value}
                readOnly={readOnly}
                onChange={(event) => onChange(event.target.value)}
                rows={8}
                spellCheck={false}
                autoCapitalize="off"
                autoCorrect="off"
                className="w-full resize-y rounded-2xl bg-surface p-4 font-mono text-base text-foreground outline-none ring-1 ring-primary/10 focus:ring-primary/50"
            />
        </>
    );
}
