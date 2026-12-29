// Uma moldura na loja: mostra a prévia com a própria foto, o custo e se já foi destravada.
import clsx from "clsx";
import { FiCheck, FiLock } from "react-icons/fi";
import { Avatar } from "@/components/ui/display/Avatar";
import type { AvatarFrameId } from "@/types/settings";

interface AvatarFrameOptionProps {
    readonly name: string;
    readonly src: string | null;
    readonly level: number;
    readonly id: AvatarFrameId;
    readonly label: string;
    readonly cost: number;
    readonly unlocked: boolean;
    readonly selected: boolean;
    readonly onSelect: () => void;
}

export function AvatarFrameOption({
    name,
    src,
    level,
    id,
    label,
    cost,
    unlocked,
    selected,
    onSelect,
}: AvatarFrameOptionProps) {
    return (
        <button
            type="button"
            disabled={!unlocked}
            onClick={onSelect}
            className={clsx(
                "flex flex-col items-center gap-1 rounded-2xl p-2 text-xs font-medium transition disabled:opacity-50",
                selected ? "bg-selection" : "bg-background",
            )}
        >
            <div className="relative">
                <Avatar name={name} src={src} level={level} frame={id} />
                {selected && (
                    <span
                        aria-hidden
                        className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full bg-primary text-on-primary"
                    >
                        <FiCheck />
                    </span>
                )}
                {!unlocked && (
                    <span
                        aria-hidden
                        className="absolute -right-1 -bottom-1 flex size-5 items-center justify-center rounded-full bg-surface text-foreground/70"
                    >
                        <FiLock />
                    </span>
                )}
            </div>
            <span className="text-title">{label}</span>
            <span className="text-foreground/70">
                {cost > 0 ? `${cost} XP` : "Grátis"}
            </span>
        </button>
    );
}
