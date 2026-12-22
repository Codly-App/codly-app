// Leva quem ainda não fez o primeiro acesso para o onboarding.
// Só decide depois que a resposta mais nova da API chegou, para não redirecionar com dado antigo.
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSettings } from "@/hooks/useSettings";

export function useOnboardingRedirect() {
    const router = useRouter();
    const { data, dataUpdatedAt, isFetching } = useSettings();
    const needsOnboarding =
        dataUpdatedAt > 0 && !isFetching && !data.onboarding.completed;

    useEffect(() => {
        if (needsOnboarding) router.replace("/onboarding");
    }, [needsOnboarding, router]);
}
