// Validação dos arquivos de projetos guiados.
import { z } from "zod";
import { lessonSchema } from "@/components/lessons/schemas/lesson-schema";

export const projectSchema = z.object({
    id: z.string().min(1),
    courseId: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    steps: lessonSchema.shape.exercises,
});
