import Link from "next/link";
import { FiAward } from "react-icons/fi";
import type { CompleteLessonResult } from "@/hooks/useCompleteLesson";

interface LessonResultProps {
    readonly total: number;
    readonly hits: number;
    readonly practice: boolean;
    readonly isPending: boolean;
    readonly isError: boolean;
    readonly errorMessage: string;
    readonly result?: CompleteLessonResult;
    readonly backHref: string;
    readonly nextHref?: string;
    readonly onRetry: () => void;
}

export function LessonResult({
    total,
    hits,
    practice,
    isPending,
    isError,
    errorMessage,
    result,
    backHref,
    nextHref,
    onRetry,
}: LessonResultProps) {
    const repeated = practice || result?.alreadyDone;

    return (
        <section className="flex flex-col items-center gap-5 rounded-3xl bg-surface p-6 text-center">
            <span aria-hidden className="text-5xl text-primary">
                <FiAward />
            </span>
            <h2 className="text-2xl font-extrabold text-title">
                {practice ? "Prática concluída!" : "Lição concluída!"}
            </h2>
            <p className="text-foreground/70">
                Você acertou {hits} de {total} exercícios.
            </p>

            {repeated && (
                <p className="text-sm text-foreground/70">
                    Você já tinha concluído esta lição, então não ganha XP de
                    novo.
                </p>
            )}
            {!practice && isPending && (
                <output className="block text-sm text-foreground/70">
                    Salvando seu progresso...
                </output>
            )}
            {!repeated && result && (
                <p className="text-3xl font-extrabold text-primary-strong dark:text-title">
                    +{result.xpEarned} XP
                </p>
            )}
            {!repeated && result && result.newAchievements.length > 0 && (
                <ul className="flex w-full flex-col gap-2">
                    {result.newAchievements.map((item) => (
                        <li
                            key={item.id}
                            className="flex items-center gap-2 rounded-2xl bg-selection p-3 text-left text-sm text-title"
                        >
                            <FiAward
                                aria-hidden
                                className="shrink-0 text-primary"
                            />
                            <span>
                                <strong>Nova conquista:</strong> {item.title}
                            </span>
                        </li>
                    ))}
                </ul>
            )}
            {isError && (
                <div className="flex flex-col items-center gap-2">
                    <p role="alert" className="text-sm text-danger">
                        {errorMessage}
                    </p>
                    <button
                        type="button"
                        onClick={onRetry}
                        className="rounded-xl bg-background px-4 py-2 text-sm font-semibold text-title"
                    >
                        Tentar de novo
                    </button>
                </div>
            )}

            {nextHref && (
                <Link
                    href={nextHref}
                    className="w-full rounded-2xl bg-primary py-3 font-semibold text-on-primary transition active:scale-95"
                >
                    Próxima lição
                </Link>
            )}
            <Link
                href={backHref}
                className={
                    nextHref
                        ? "w-full rounded-2xl bg-background py-3 font-semibold text-title transition active:scale-95"
                        : "w-full rounded-2xl bg-primary py-3 font-semibold text-on-primary transition active:scale-95"
                }
            >
                Voltar à trilha
            </Link>
        </section>
    );
}
