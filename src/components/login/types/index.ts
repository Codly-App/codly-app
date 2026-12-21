// Tipos da tela de login: modo (entrar ou criar conta) e dados do formulário.
export type AuthMode = "login" | "register";

export interface EmailAuthValues {
    name: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
}
