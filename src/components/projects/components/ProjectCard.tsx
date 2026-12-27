// Cartão de um projeto na lista, com o andamento das etapas.
import Link from "next/link";
import type { Project } from "@/components/projects/types";
import { ProgressBar } from "@/components/ui/display/ProgressBar";

interface ProjectCardProps {
    readonly project: Project;
    readonly done: number;
}

export function ProjectCard({ project, done }: ProjectCardProps) {
    const total = project.steps.length;

    return (
        <Link
            href={`/projects?id=${project.id}`}
            className="flex flex-col gap-3 rounded-2xl bg-surface p-4 transition active:scale-95"
        >
            <h2 className="font-semibold text-title">{project.title}</h2>
            <p className="text-sm text-foreground/70">{project.description}</p>
            <ProgressBar value={(done / total) * 100} label={project.title} />
            <p className="text-xs text-foreground/70">
                {done >= total
                    ? "Concluído"
                    : `${done} de ${total} etapas · 100 XP ao terminar`}
            </p>
        </Link>
    );
}
