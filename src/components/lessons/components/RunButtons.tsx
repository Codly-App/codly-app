// Linha com o botão "Rodar" e o botão "Dica" que ficam embaixo do editor de código.
import { FiPlay } from "react-icons/fi";
import { HintDialog } from "@/components/lessons/components/HintDialog";

interface RunButtonsProps {
    readonly disabled: boolean;
    readonly running: boolean;
    readonly hint: string;
    readonly onRun: () => void;
}

export function RunButtons({
    disabled,
    running,
    hint,
    onRun,
}: RunButtonsProps) {
    return (
        <div className="flex gap-2">
            <button
                type="button"
                disabled={disabled || running}
                onClick={onRun}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-primary py-3 font-semibold text-on-primary transition active:scale-95 disabled:opacity-40"
            >
                <FiPlay aria-hidden />
                {running ? "Rodando..." : "Rodar"}
            </button>
            <HintDialog hint={hint} />
        </div>
    );
}
