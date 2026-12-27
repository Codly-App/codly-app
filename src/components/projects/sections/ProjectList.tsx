// Lista dos projetos guiados.
import { ProjectCard } from "@/components/projects/components/ProjectCard";
import { PROJECTS } from "@/components/projects/data/projects";

interface ProjectListProps {
    readonly doneOf: (projectId: string) => number;
}

export function ProjectList({ doneOf }: ProjectListProps) {
    return (
        <div className="flex flex-col gap-3 md:grid md:grid-cols-2">
            {PROJECTS.map((project) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                    done={doneOf(project.id)}
                />
            ))}
        </div>
    );
}
