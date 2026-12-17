import type {
    DailyGoalXp,
    OnboardingExperience,
    OnboardingGoal,
} from "@/types/settings";

export interface OnboardingOption<T extends string | number> {
    value: T;
    label: string;
    description: string;
}

export const GOAL_CHOICES: OnboardingOption<OnboardingGoal>[] = [
    {
        value: "career",
        label: "Conseguir um emprego ou mudar de carreira",
        description: "Quero aprender para trabalhar com tecnologia.",
    },
    {
        value: "school",
        label: "Ir melhor na escola ou na faculdade",
        description: "Preciso de programação nos meus estudos.",
    },
    {
        value: "hobby",
        label: "Aprender por diversão",
        description: "Tenho curiosidade e quero criar coisas.",
    },
];

export const EXPERIENCE_CHOICES: OnboardingOption<OnboardingExperience>[] = [
    {
        value: "none",
        label: "Nunca programei",
        description: "Estou começando do zero.",
    },
    {
        value: "some",
        label: "Já vi um pouco",
        description: "Conheço alguns conceitos, mas quero firmar a base.",
    },
    {
        value: "experienced",
        label: "Já programo",
        description: "Quero praticar e aprender mais.",
    },
];

export const DAILY_GOAL_CHOICES: OnboardingOption<DailyGoalXp>[] = [
    { value: 20, label: "20 XP por dia", description: "Leve: umas 2 lições." },
    {
        value: 50,
        label: "50 XP por dia",
        description: "Equilibrado: umas 5 lições.",
    },
    {
        value: 100,
        label: "100 XP por dia",
        description: "Intenso: umas 10 lições.",
    },
];
