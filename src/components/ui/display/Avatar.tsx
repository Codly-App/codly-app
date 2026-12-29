// Foto redonda do usuário, ou a inicial do nome quando não há foto. Nível alto ganha uma moldura.
import clsx from "clsx";
import Image from "next/image";

interface AvatarProps {
    readonly name: string;
    readonly src?: string | null;
    readonly size?: "md" | "lg";
    readonly level?: number;
}

function frameOf(level?: number) {
    if (!level || level < 5) return null;
    if (level < 10) return "ring-2 ring-primary/50";
    if (level < 20) return "ring-2 ring-primary";
    if (level < 30) return "ring-2 ring-flame";
    return "ring-2 ring-success";
}

export function Avatar({ name, src, size = "md", level }: AvatarProps) {
    const initial = name.trim().charAt(0).toUpperCase();
    const sizeClass = size === "lg" ? "size-24 text-4xl" : "size-12 text-xl";

    return (
        <div
            className={clsx(
                "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary font-bold text-on-primary",
                sizeClass,
                frameOf(level),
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
