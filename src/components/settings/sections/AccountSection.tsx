// Bloco "Conta" das configurações, com instalar o app, o widget e apagar a conta.
import { AddWidgetButton } from "@/components/settings/components/AddWidgetButton";
import { DeleteAccountButton } from "@/components/settings/components/DeleteAccountButton";
import { InstallAppButton } from "@/components/settings/components/InstallAppButton";
import { SettingsGroup } from "@/components/ui/display/SettingsGroup";

export function AccountSection() {
    return (
        <SettingsGroup title="Conta">
            <InstallAppButton />
            <AddWidgetButton />
            <DeleteAccountButton />
        </SettingsGroup>
    );
}
