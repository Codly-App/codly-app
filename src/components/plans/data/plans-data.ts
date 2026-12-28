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
            "Cursos do zero e intermediários",
            "Até 3 cursos em andamento ao mesmo tempo",
            "XP, sequência diária, metas e conquistas",
            "Amigos e ranking",
        ],
    },
    {
        id: "pro",
        name: "Pro",
        description: "Para ir mais longe.",
        features: [
            "Tudo do plano gratuito",
            "Cursos avançados",
            "Desafios e recursos exclusivos no futuro",
        ],
    },
];
