import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSettings } from "@/hooks/useSettings";

/** Leva quem ainda não fez o primeiro acesso para o onboarding. */
export function useOnboardingRedirect() {
    const router = useRouter();
    const { data, dataUpdatedAt } = useSettings();
    const needsOnboarding = dataUpdatedAt > 0 && !data.onboarding.completed;

    useEffect(() => {
        if (needsOnboarding) router.replace("/onboarding");
    }, [needsOnboarding, router]);
}
