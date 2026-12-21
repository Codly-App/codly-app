// Linha divisória "ou continue com e-mail" entre o Google e o formulário.
export function AuthDivider() {
    return (
        <div className="my-6 flex items-center gap-4">
            <span className="h-px flex-1 bg-primary/10" />
            <span className="text-xs text-foreground/70">
                ou continue com e-mail
            </span>
            <span className="h-px flex-1 bg-primary/10" />
        </div>
    );
}
