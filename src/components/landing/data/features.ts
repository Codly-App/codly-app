import type { IconType } from "react-icons";
import { FiAward, FiBookOpen, FiTrendingUp, FiUsers } from "react-icons/fi";

export interface Feature {
    icon: IconType;
    title: string;
    description: string;
}

export const FEATURES: Feature[] = [
    {
        icon: FiBookOpen,
        title: "Lições rápidas",
        description:
            "Explicações curtas e exercícios práticos, para estudar em poucos minutos por dia.",
    },
    {
        icon: FiTrendingUp,
        title: "XP e sequência",
        description:
            "Ganhe pontos a cada lição e mantenha a sequência diária para criar o hábito de estudar.",
    },
    {
        icon: FiAward,
        title: "Conquistas",
        description:
            "Desbloqueie conquistas conforme você evolui e acompanhe seu nível.",
    },
    {
        icon: FiUsers,
        title: "Amigos e ranking",
        description: "Adicione amigos, compare o XP e aprenda em comunidade.",
    },
];

export const COURSES = [
    {
        title: "SQL do zero",
        description: "Consultas, filtros, ordenação, resumos e junções.",
    },
    {
        title: "JavaScript do zero",
        description:
            "Variáveis, decisões, repetições, funções, arrays e objetos.",
    },
];
