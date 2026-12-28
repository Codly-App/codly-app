// Botão de canto para ouvir a explicação em áudio. Começa desligado.
import clsx from "clsx";
import { FiVolume2, FiVolumeX } from "react-icons/fi";

interface ListenButtonProps {
    readonly listening: boolean;
    readonly onToggle: () => void;
}

export function ListenButton({ listening, onToggle }: ListenButtonProps) {
    const Icon = listening ? FiVolume2 : FiVolumeX;

    return (
        <button
            type="button"
            onClick={onToggle}
            aria-pressed={listening}
            className={clsx(
                "flex items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold transition active:scale-95",
                listening
                    ? "bg-primary text-on-primary"
                    : "bg-surface text-primary",
            )}
        >
            <Icon aria-hidden className="text-base" />
            {listening ? "Parar áudio" : "Ouvir"}
        </button>
    );
}
