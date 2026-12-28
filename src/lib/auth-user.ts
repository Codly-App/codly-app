// Pega o nome, e-mail e foto da pessoa que está logada.
import { getCurrentUser } from "@/lib/auth";

export interface AuthUserInfo {
    name: string;
    email: string;
    picture: string | null;
}

export function getAuthUserInfo(): AuthUserInfo {
    const user = getCurrentUser();

    return {
        name: user?.name || user?.email?.split("@")[0] || "Estudante",
        email: user?.email ?? "",
        picture: user?.picture ?? null,
    };
}
