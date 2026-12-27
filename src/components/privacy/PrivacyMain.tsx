// Tela da política de privacidade do Codly.
import { PolicySection } from "@/components/privacy/components/PolicySection";
import { COLLECTED_TOPICS } from "@/components/privacy/data/collected";
import { UPDATED_AT } from "@/components/privacy/data/contact";
import { RIGHTS_TOPICS } from "@/components/privacy/data/rights";
import { SHARING_TOPICS } from "@/components/privacy/data/sharing";
import { SubPageLayout } from "@/components/ui/navigation/SubPageLayout";

const TOPICS = [...COLLECTED_TOPICS, ...SHARING_TOPICS, ...RIGHTS_TOPICS];

export function PrivacyMain() {
    return (
        <SubPageLayout title="Política de Privacidade" backHref="/">
            <p className="text-xs text-foreground/70">
                Atualizada em {UPDATED_AT}.
            </p>
            {TOPICS.map((topic) => (
                <PolicySection key={topic.id} topic={topic} />
            ))}
        </SubPageLayout>
    );
}
