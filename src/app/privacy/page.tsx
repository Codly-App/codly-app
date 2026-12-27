// Rota /privacy: política de privacidade. É pública, para qualquer pessoa ler sem login.
import type { Metadata } from "next";
import { PrivacyMain } from "@/components/privacy/PrivacyMain";

export const metadata: Metadata = {
    title: "Política de Privacidade | Codly",
};

export default function PrivacyPage() {
    return <PrivacyMain />;
}
