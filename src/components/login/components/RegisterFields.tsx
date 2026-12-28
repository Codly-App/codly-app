// Campos extras do cadastro: nome completo e telefone.
import { FiPhone, FiUser } from "react-icons/fi";
import { TextField } from "@/components/login/components/TextField";

interface RegisterFieldsProps {
    readonly name: string;
    readonly phone: string;
    readonly onChange: (field: "name" | "phone", value: string) => void;
}

export function RegisterFields({ name, phone, onChange }: RegisterFieldsProps) {
    return (
        <>
            <TextField
                id="name"
                label="Nome completo"
                icon={<FiUser />}
                autoComplete="name"
                placeholder="Seu nome completo"
                minLength={3}
                value={name}
                onChange={(value) => onChange("name", value)}
            />
            <TextField
                id="phone"
                type="tel"
                label="Telefone com DDD"
                icon={<FiPhone />}
                autoComplete="tel"
                placeholder="(85) 99999-9999"
                hint="Usaremos este número como contato."
                value={phone}
                onChange={(value) => onChange("phone", value)}
            />
        </>
    );
}
