// Cabeçalho da tela de amigos, com o título e uma explicação curta.
export function FriendsHeader() {
    return (
        <header className="space-y-2">
            <h1 className="text-2xl font-bold text-title">Amigos</h1>
            <p className="text-sm text-foreground/70">
                Encontre pessoas, compartilhe sua evolução e aprenda em
                comunidade.
            </p>
        </header>
    );
}
