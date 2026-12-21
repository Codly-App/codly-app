// Rota /profile: abre a tela de perfil.
import { AuthGuard } from "@/components/auth/AuthGuard";
import { ProfileMain } from "@/components/profile/ProfileMain";

export default function ProfilePage() {
    return (
        <AuthGuard>
            <ProfileMain />
        </AuthGuard>
    );
}
