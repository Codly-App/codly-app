// Quem está logado no momento. Sem internet, continua valendo o último login guardado no aparelho.
import type { User } from "@supabase/supabase-js";
import { SESSION_KEY, supabase } from "@/lib/supabase/client";

export interface AuthUser {
    id: string;
    email: string;
    name: string;
    picture: string | null;
    emailVerified: boolean;
    usesPassword: boolean;
}

let current: AuthUser | null = null;

function toAuthUser(user: User): AuthUser {
    const profile = user.user_metadata;

    return {
        id: user.id,
        email: user.email ?? "",
        name: profile.full_name ?? profile.name ?? "",
        picture: profile.avatar_url ?? profile.picture ?? null,
        emailVerified: Boolean(user.email_confirmed_at),
        usesPassword: user.app_metadata.providers?.includes("email") ?? false,
    };
}

function savedOfflineUser(): User | null {
    if (navigator.onLine) return null;

    try {
        return (
            JSON.parse(localStorage.getItem(SESSION_KEY) ?? "null")?.user ??
            null
        );
    } catch {
        return null;
    }
}

export const getCurrentUser = () => current;

export function watchAuth(onChange: (user: AuthUser | null) => void) {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        const user = session?.user ?? savedOfflineUser();

        current = user ? toAuthUser(user) : null;
        onChange(current);
    });

    return () => data.subscription.unsubscribe();
}

export async function getAccessToken() {
    const { data } = await supabase.auth.getSession();

    return data.session?.access_token;
}
