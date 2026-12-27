// Menu do perfil com os atalhos para as outras telas e o botão de sair.
import {
    FiAward,
    FiClock,
    FiSettings,
    FiShield,
    FiSliders,
    FiStar,
} from "react-icons/fi";
import { MenuItem } from "@/components/ui/navigation/MenuItem";

export function ProfileMenu() {
    return (
        <nav aria-label="Opções da conta" className="flex flex-col gap-3">
            <MenuItem
                href="/history"
                icon={<FiClock />}
                label="Histórico de estudo"
            />
            <MenuItem
                href="/certificates"
                icon={<FiAward />}
                label="Certificados"
            />
            <MenuItem href="/plans" icon={<FiStar />} label="Planos" />
            <MenuItem
                href="/preferences"
                icon={<FiSliders />}
                label="Preferências"
            />
            <MenuItem
                href="/settings"
                icon={<FiSettings />}
                label="Configurações"
            />
            <MenuItem
                href="/security-privacy"
                icon={<FiShield />}
                label="Segurança e privacidade"
            />
        </nav>
    );
}
