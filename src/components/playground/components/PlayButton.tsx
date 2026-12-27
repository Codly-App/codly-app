// Botão "Rodar" do playground.
import { FiPlay } from "react-icons/fi";

interface PlayButtonProps {
    readonly running: boolean;
    readonly onRun: () => void;
}

export function PlayButton({ running, onRun }: PlayButtonProps) {
    return (
        <button
            type="button"
            disabled={running}
            onClick={onRun}
            className="flex items-center justify-center gap-2 rounded-2xl bg-primary py-3 font-semibold text-on-primary transition active:scale-95 disabled:opacity-40"
        >
            <FiPlay aria-hidden />
            {running ? "Rodando..." : "Rodar"}
        </button>
    );
}
