// Tipos dos projetos guiados: o projeto e suas etapas, que são exercícios de escrever código.
import type { Exercise } from "@/components/lessons/types";

export interface Project {
    id: string;
    courseId: string;
    title: string;
    description: string;
    steps: Exercise[];
}
