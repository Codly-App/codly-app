// Botões de voltar, continuar e concluir do primeiro acesso, com a mensagem de erro.
interface OnboardingActionsProps {
    readonly step: number;
    readonly isLast: boolean;
    readonly canContinue: boolean;
    readonly saving: boolean;
    readonly error: string;
    readonly onBack: () => void;
    readonly onNext: () => void;
    readonly onFinish: () => void;
}

export function OnboardingActions({
    step,
    isLast,
    canContinue,
    saving,
    error,
    onBack,
    onNext,
    onFinish,
}: OnboardingActionsProps) {
    let label = "Continuar";

    if (isLast) label = saving ? "Salvando..." : "Começar a estudar";

    return (
        <div className="mt-auto flex flex-col gap-3">
            {error && (
                <p role="alert" className="text-sm text-danger">
                    {error}
                </p>
            )}
            <div className="flex gap-3">
                {step > 0 && (
                    <button
                        type="button"
                        disabled={saving}
                        onClick={onBack}
                        className="rounded-2xl bg-surface px-5 py-3 font-semibold text-title"
                    >
                        Voltar
                    </button>
                )}
                <button
                    type="button"
                    disabled={!canContinue || saving}
                    onClick={isLast ? onFinish : onNext}
                    className="flex-1 rounded-2xl bg-primary py-3 font-semibold text-on-primary transition active:scale-95 disabled:opacity-40"
                >
                    {label}
                </button>
            </div>
        </div>
    );
}
