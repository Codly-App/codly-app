// Campos do formulário de login e de cadastro por e-mail.
"use client";

import { FiMail } from "react-icons/fi";
import { Captcha } from "@/components/login/components/Captcha";
import { ForgotPasswordLink } from "@/components/login/components/ForgotPasswordLink";
import { FormMessages } from "@/components/login/components/FormMessages";
import { PasswordField } from "@/components/login/components/PasswordField";
import { RegisterFields } from "@/components/login/components/RegisterFields";
import { SubmitButton } from "@/components/login/components/SubmitButton";
import { TextField } from "@/components/login/components/TextField";
import type { AuthMode, EmailAuthValues } from "@/components/login/types";

interface EmailFormProps {
    readonly mode: AuthMode;
    readonly values: EmailAuthValues;
    readonly loading: boolean;
    readonly error: string;
    readonly notice: string;
    readonly onChange: (field: keyof EmailAuthValues, value: string) => void;
    readonly onCaptchaToken: (token: string) => void;
    readonly captchaPending: boolean;
    readonly captchaResetKey: number;
    readonly onSubmit: () => void;
    readonly onResetPassword: () => void;
}

export function EmailForm({
    mode,
    values,
    loading,
    error,
    notice,
    onChange,
    onCaptchaToken,
    captchaPending,
    captchaResetKey,
    onSubmit,
    onResetPassword,
}: EmailFormProps) {
    const isRegister = mode === "register";

    return (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                onSubmit();
            }}
            className="space-y-4"
        >
            {isRegister && (
                <RegisterFields
                    name={values.name}
                    phone={values.phone}
                    onChange={onChange}
                />
            )}
            <TextField
                id="email"
                type="email"
                label="E-mail"
                icon={<FiMail />}
                autoComplete="email"
                placeholder="seuemail@exemplo.com"
                value={values.email}
                onChange={(value) => onChange("email", value)}
            />
            <PasswordField
                id="password"
                label="Senha"
                autoComplete={isRegister ? "new-password" : "current-password"}
                placeholder={
                    isRegister ? "Mínimo de 8 caracteres" : "Digite sua senha"
                }
                minLength={isRegister ? 8 : undefined}
                value={values.password}
                onChange={(value) => onChange("password", value)}
            />
            {isRegister && (
                <PasswordField
                    id="confirmPassword"
                    label="Confirmar senha"
                    autoComplete="new-password"
                    placeholder="Repita sua senha"
                    value={values.confirmPassword}
                    onChange={(value) => onChange("confirmPassword", value)}
                />
            )}
            {!isRegister && (
                <ForgotPasswordLink
                    loading={loading}
                    onClick={onResetPassword}
                />
            )}
            <Captcha key={captchaResetKey} onToken={onCaptchaToken} />
            <FormMessages error={error} notice={notice} />
            <SubmitButton
                loading={loading || captchaPending}
                isRegister={isRegister}
            />
        </form>
    );
}
