// Rota /friends: abre a tela de amigos.
import { Suspense } from "react";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { FriendsMain } from "@/components/friends/FriendsMain";

export default function FriendsPage() {
    return (
        <AuthGuard>
            <Suspense>
                <FriendsMain />
            </Suspense>
        </AuthGuard>
    );
}
