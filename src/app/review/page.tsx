// Rota /review: revisão dos exercícios errados, só para quem está logado.
import { AuthGuard } from "@/components/auth/AuthGuard";
import { ReviewMain } from "@/components/review/ReviewMain";

export default function ReviewPage() {
    return (
        <AuthGuard>
            <ReviewMain />
        </AuthGuard>
    );
}
