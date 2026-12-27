// Tela de projeto concluído, com o XP ganho quando é a primeira vez.
import Link from "next/link";

interface ProjectDoneProps {
    readonly title: string;
    readonly xp: number;
}

export function ProjectDone({ title, xp }: ProjectDoneProps) {
    return (
        <section className="flex flex-col gap-4 rounded-3xl bg-surface p-6 text-center">
            <h2 className="text-2xl font-extrabold text-title">
                Projeto concluído!
            </h2>
            <p className="text-foreground/70">Você terminou: {title}.</p>
            {xp > 0 && (
                <p className="text-3xl font-extrabold text-primary">+{xp} XP</p>
            )}
            <Link
                href="/projects"
                className="rounded-2xl bg-primary py-3 font-semibold text-on-primary"
            >
                Ver outros projetos
            </Link>
        </section>
    );
}
