// Banco dos desafios diários. A quantidade é a mesma configurada na API.
import raw from "@/components/daily/data/challenges.json";
import { lessonSchema } from "@/components/lessons/schemas/lesson-schema";

export const CHALLENGES = lessonSchema.shape.exercises.parse(raw);
