// Aviso abaixo da saída: diz se a saída já é igual ao esperado ou se ainda está diferente.
import clsx from "clsx";
import { FiCheckCircle } from "react-icons/fi";

interface MatchNoticeProps {
    readonly matched: boolean;
}

export function MatchNotice({ matched }: MatchNoticeProps) {
    return (
        <p
            aria-live="polite"
            className={clsx(
                "flex items-center gap-2 text-sm font-semibold",
                matched ? "text-success" : "text-foreground/70",
            )}
        >
            {matched ? (
                <>
                    <FiCheckCircle aria-hidden />
                    Saída igual ao esperado! Toque em Verificar.
                </>
            ) : (
                "A saída ainda é diferente do esperado."
            )}
        </p>
    );
}
