// Tela de projetos guiados: a lista, ou o projeto escolhido (?id=).
"use client";

import { useSearchParams } from "next/navigation";
import { PROJECTS } from "@/components/projects/data/projects";
import { useProjectProgress } from "@/components/projects/hooks/useProjects";
import { ProjectEnroll } from "@/components/projects/sections/ProjectEnroll";
import { ProjectList } from "@/components/projects/sections/ProjectList";
import { SubPageLayout } from "@/components/ui/navigation/SubPageLayout";

export function ProjectsMain() {
    const id = useSearchParams().get("id");
    const project = PROJECTS.find((item) => item.id === id);
    const { data, isLoading, isError } = useProjectProgress();
    const doneOf = (projectId: string) =>
        data?.find((item) => item.projectId === projectId)?.stepsDone ?? 0;

    return (
        <SubPageLayout
            title={project?.title ?? "Projetos"}
            backHref={project ? "/projects" : "/"}
        >
            {isLoading && (
                <output className="block text-sm text-foreground/70">
                    Carregando...
                </output>
            )}
            {isError && (
                <p role="alert" className="text-sm text-danger">
                    Não foi possível carregar os projetos.
                </p>
            )}
            {data && !project && <ProjectList doneOf={doneOf} />}
            {data && project && (
                <ProjectEnroll
                    key={project.id}
                    project={project}
                    done={doneOf(project.id)}
                />
            )}
        </SubPageLayout>
    );
}
