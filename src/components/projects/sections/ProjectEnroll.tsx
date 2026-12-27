// Só abre o projeto para quem tem o curso dele ativo. Senão, pede para adicionar.
"use client";

import Link from "next/link";
import { FiBookOpen } from "react-icons/fi";
import { ProjectPlayer } from "@/components/projects/sections/ProjectPlayer";
import type { Project } from "@/components/projects/types";
import { EmptyState } from "@/components/ui/display/EmptyState";
import { useCourses } from "@/hooks/useCourses";

interface ProjectEnrollProps {
    readonly project: Project;
    readonly done: number;
}

export function ProjectEnroll({ project, done }: ProjectEnrollProps) {
    const { data } = useCourses();
    const course = data?.find((item) => item.id === project.courseId);

    if (!data) return null;

    if (!course?.enrolled) {
        return (
            <EmptyState
                icon={<FiBookOpen />}
                title="Adicione o curso primeiro"
                description={`Este projeto faz parte do curso ${course?.title ?? ""}.`}
            >
                <Link href="/courses" className="font-semibold text-primary">
                    Ver cursos
                </Link>
            </EmptyState>
        );
    }

    return <ProjectPlayer project={project} done={done} />;
}
