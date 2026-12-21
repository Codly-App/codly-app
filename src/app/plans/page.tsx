// Rota /plans: abre a tela de planos.
import { AuthGuard } from "@/components/auth/AuthGuard";
import { PlansMain } from "@/components/plans/PlansMain";

export default function PlansPage() {
    return (
        <AuthGuard>
            <PlansMain />
        </AuthGuard>
    );
}
