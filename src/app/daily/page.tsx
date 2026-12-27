// Rota /daily: desafio diário de código, só para quem está logado.
import { AuthGuard } from "@/components/auth/AuthGuard";
import { DailyMain } from "@/components/daily/DailyMain";

export default function DailyPage() {
    return (
        <AuthGuard>
            <DailyMain />
        </AuthGuard>
    );
}
