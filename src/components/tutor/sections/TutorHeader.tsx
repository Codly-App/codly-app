// Cabeçalho da tela do Tutor Codly, com o nome do curso escolhido.
interface TutorHeaderProps {
    readonly courseName?: string;
    readonly onChangeCourse?: () => void;
}

export function TutorHeader({ courseName, onChangeCourse }: TutorHeaderProps) {
    return (
        <header className="flex items-center justify-between gap-3">
            <div>
                <h1 className="text-xl font-bold text-title">Tutor Codly</h1>
                {courseName && (
                    <p className="text-sm text-foreground/70">{courseName}</p>
                )}
            </div>
            {onChangeCourse && (
                <button
                    type="button"
                    onClick={onChangeCourse}
                    className="cursor-pointer text-xs font-medium text-primary hover:underline"
                >
                    Trocar curso
                </button>
            )}
        </header>
    );
}
