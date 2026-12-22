// Aviso de que a lição feita sem internet será enviada depois.
export function QueuedNotice() {
    return (
        <output className="block rounded-2xl bg-selection p-3 text-center text-sm font-semibold text-title">
            Sem internet: a lição ficou salva e será enviada quando a conexão
            voltar.
        </output>
    );
}
