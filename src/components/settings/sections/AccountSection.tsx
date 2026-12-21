// Bloco "Conta" das configurações, com instalar o app e apagar a conta.
import { DeleteAccountButton } from "@/components/settings/components/DeleteAccountButton";
import { InstallAppButton } from "@/components/settings/components/InstallAppButton";
import { SettingsGroup } from "@/components/ui/display/SettingsGroup";

export function AccountSection() {
    return (
        <SettingsGroup title="Conta">
            <InstallAppButton />
            <DeleteAccountButton />
        </SettingsGroup>
    );
}
