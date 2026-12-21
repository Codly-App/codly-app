// Rota /history: abre o histórico de estudo do aluno, só para quem está logado.
import { AuthGuard } from "@/components/auth/AuthGuard";
import { HistoryMain } from "@/components/history/HistoryMain";

export default function HistoryPage() {
    return (
        <AuthGuard>
            <HistoryMain />
        </AuthGuard>
    );
}
