// Rota /projects: projetos guiados, só para quem está logado.
import { Suspense } from "react";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { ProjectsMain } from "@/components/projects/ProjectsMain";

export default function ProjectsPage() {
    return (
        <AuthGuard>
            <Suspense>
                <ProjectsMain />
            </Suspense>
        </AuthGuard>
    );
}
