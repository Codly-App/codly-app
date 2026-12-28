// Rota /tutor: abre o Tutor Codly.
import { Suspense } from "react";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { TutorMain } from "@/components/tutor/TutorMain";

export default function TutorPage() {
    return (
        <AuthGuard>
            <Suspense>
                <TutorMain />
            </Suspense>
        </AuthGuard>
    );
}
