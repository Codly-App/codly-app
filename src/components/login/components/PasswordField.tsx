"use client";

import { useState } from "react";
import { FiEye, FiEyeOff, FiLock } from "react-icons/fi";
import { TextField } from "@/components/login/components/TextField";

interface PasswordFieldProps {
    readonly id: string;
    readonly label: string;
    readonly value: string;
    readonly onChange: (value: string) => void;
    readonly autoComplete: string;
    readonly placeholder: string;
    readonly minLength?: number;
}

/** Campo de senha com o botão de mostrar e ocultar. */
export function PasswordField({
    id,
    label,
    value,
    onChange,
    autoComplete,
    placeholder,
    minLength,
}: PasswordFieldProps) {
    const [visible, setVisible] = useState(false);

    return (
        <TextField
            id={id}
            type={visible ? "text" : "password"}
            label={label}
            icon={<FiLock />}
            autoComplete={autoComplete}
            placeholder={placeholder}
            minLength={minLength}
            value={value}
            onChange={onChange}
            trailing={
                <button
                    type="button"
                    onClick={() => setVisible(!visible)}
                    aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-foreground/70 hover:text-primary"
                >
                    {visible ? <FiEyeOff /> : <FiEye />}
                </button>
            }
        />
    );
}
