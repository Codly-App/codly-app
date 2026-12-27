// Rota /playground: editor livre de código, só para quem está logado.
import { AuthGuard } from "@/components/auth/AuthGuard";
import { PlaygroundMain } from "@/components/playground/PlaygroundMain";

export default function PlaygroundPage() {
    return (
        <AuthGuard>
            <PlaygroundMain />
        </AuthGuard>
    );
}
