// Rota /landing: abre a página de apresentação do Codly.
import type { Metadata } from "next";
import { LandingMain } from "@/components/landing/LandingMain";

export const metadata: Metadata = {
    title: "Aprenda programação de forma prática",
    description:
        "Lições curtas, desafios, XP e sequência diária para aprender SQL e JavaScript do zero.",
};

export default function LandingPage() {
    return <LandingMain />;
}
