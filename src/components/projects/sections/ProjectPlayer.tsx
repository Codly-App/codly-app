// Faz o projeto uma etapa por vez. Só avança quando a etapa está certa.
"use client";

import { useState } from "react";
import { ExerciseStep } from "@/components/lessons/sections/ExerciseStep";
import { useSaveProjectStep } from "@/components/projects/hooks/useProjects";
import { ProjectDone } from "@/components/projects/sections/ProjectDone";
import type { Project } from "@/components/projects/types";
import { ProgressBar } from "@/components/ui/display/ProgressBar";

interface ProjectPlayerProps {
    readonly project: Project;
    readonly done: number;
}

export function ProjectPlayer({ project, done }: ProjectPlayerProps) {
    const total = project.steps.length;
    const [step, setStep] = useState(done >= total ? 0 : done);
    const [attempt, setAttempt] = useState(0);
    const [right, setRight] = useState(false);
    const save = useSaveProjectStep(project.id);

    if (step >= total) {
        return (
            <ProjectDone title={project.title} xp={save.data?.xpEarned ?? 0} />
        );
    }

    function advance() {
        if (!right) {
            setAttempt(attempt + 1);
            return;
        }

        save.mutate(step + 1, {
            onSuccess: () => {
                setRight(false);
                setStep(step + 1);
            },
        });
    }

    return (
        <>
            <ProgressBar
                value={(step / total) * 100}
                label="Progresso do projeto"
            />
            <p className="text-xs font-medium text-foreground/70">
                Etapa {step + 1} de {total}. Se errar, o botão continuar volta
                para tentar de novo.
            </p>
            {save.isError && (
                <p role="alert" className="text-sm text-danger">
                    Não foi possível salvar a etapa. Confira sua internet e
                    toque em continuar de novo.
                </p>
            )}
            <ExerciseStep
                key={`${step}-${attempt}`}
                exercise={project.steps[step]}
                isLast={step === total - 1}
                onChecked={setRight}
                onContinue={advance}
            />
        </>
    );
}
