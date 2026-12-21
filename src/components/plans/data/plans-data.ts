// Lista dos planos (gratuito e Pro) com preço e vantagens de cada um.
import type { SummaryPlan } from "@/types/summary";

export interface PlanInfo {
    id: SummaryPlan;
    name: string;
    description: string;
    features: string[];
}

export const PLANS: PlanInfo[] = [
    {
        id: "free",
        name: "Gratuito",
        description: "Para começar a aprender sem pagar nada.",
        features: [
            "Cursos iniciais de SQL e JavaScript",
            "Até 2 cursos ao mesmo tempo",
            "XP, sequência diária, metas e conquistas",
            "Amigos e ranking",
        ],
    },
    {
        id: "pro",
        name: "Pro",
        description: "Para ir mais longe, sem limites.",
        features: [
            "Tudo do plano gratuito",
            "Cursos avançados",
            "Quantos cursos quiser ao mesmo tempo",
            "Desafios e recursos exclusivos no futuro",
        ],
    },
];
