import { AuthGuard } from "@/components/auth/AuthGuard";
import { OnboardingMain } from "@/components/onboarding/OnboardingMain";

export default function OnboardingPage() {
    return (
        <AuthGuard>
            <OnboardingMain />
        </AuthGuard>
    );
}
