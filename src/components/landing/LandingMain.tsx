// Página de apresentação do app: topo, vantagens, cursos e rodapé.
import { LandingCourses } from "@/components/landing/sections/LandingCourses";
import { LandingFeatures } from "@/components/landing/sections/LandingFeatures";
import { LandingHero } from "@/components/landing/sections/LandingHero";
import { PrivacyLink } from "@/components/ui/navigation/PrivacyLink";

export function LandingMain() {
    return (
        <main className="flex min-h-dvh flex-col bg-background">
            <LandingHero />
            <LandingFeatures />
            <LandingCourses />
            <footer className="px-4 py-8 text-center text-sm text-foreground/70">
                <p>Codly Tecnologia Educacional. Aprenda. Pratique. Evolua.</p>
                <PrivacyLink />
            </footer>
        </main>
    );
}
