// Foto redonda do usuário, ou a inicial do nome quando não há foto. Mostra a moldura da conta.
import clsx from "clsx";
import Image from "next/image";
import type { AvatarFrameId } from "@/types/settings";

interface AvatarProps {
    readonly name: string;
    readonly src?: string | null;
    readonly size?: "md" | "lg";
    readonly level?: number;
    readonly frame?: AvatarFrameId;
}

const FRAME_CLASSES: Record<Exclude<AvatarFrameId, "auto">, string | null> = {
    none: null,
    bronze: "ring-2 ring-primary/50",
    prata: "ring-2 ring-primary",
    ouro: "ring-2 ring-flame",
    diamante: "ring-2 ring-success",
};

function autoFrame(level?: number): Exclude<AvatarFrameId, "auto"> {
    if (!level || level < 5) return "none";
    if (level < 10) return "bronze";
    if (level < 20) return "prata";
    if (level < 30) return "ouro";
    return "diamante";
}

export function Avatar({
    name,
    src,
    size = "md",
    level,
    frame = "auto",
}: AvatarProps) {
    const initial = name.trim().charAt(0).toUpperCase();
    const sizeClass = size === "lg" ? "size-24 text-4xl" : "size-12 text-xl";
    const resolved = frame === "auto" ? autoFrame(level) : frame;

    return (
        <div
            className={clsx(
                "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary font-bold text-on-primary",
                sizeClass,
                FRAME_CLASSES[resolved],
            )}
        >
            {src ? (
                <Image
                    src={src}
                    alt={`Foto de ${name}`}
                    width={96}
                    height={96}
                    referrerPolicy="no-referrer"
                    className="size-full object-cover"
                />
            ) : (
                <span aria-hidden>{initial}</span>
            )}
        </div>
    );
}
