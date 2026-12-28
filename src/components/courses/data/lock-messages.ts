// Textos mostrados quando um curso está bloqueado (plano ou limite de cursos).
import type { LockReason } from "@/components/courses/types";

export const LOCK_MESSAGES: Record<LockReason, string> = {
    plan: "Curso exclusivo do plano Pro.",
    limit: "Você já tem 3 cursos em andamento. Termine ou remova um deles para abrir outro.",
};
