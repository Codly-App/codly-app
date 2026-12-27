// Tela de segurança e privacidade: junta o bloco de privacidade e o de segurança.
import { PrivacySection } from "@/components/security-privacy/sections/PrivacySection";
import { SecuritySection } from "@/components/security-privacy/sections/SecuritySection";
import { PrivacyLink } from "@/components/ui/navigation/PrivacyLink";
import { SubPageLayout } from "@/components/ui/navigation/SubPageLayout";

export function SecurityPrivacyMain() {
    return (
        <SubPageLayout title="Segurança e privacidade">
            <PrivacySection />
            <SecuritySection />
            <PrivacyLink className="text-center" />
        </SubPageLayout>
    );
}
