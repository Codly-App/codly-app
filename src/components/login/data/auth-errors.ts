// Mensagens em português para os erros de login e cadastro.
import { isAuthError } from "@supabase/supabase-js";

const MESSAGES: Record<string, string> = {
    user_already_exists: "Este e-mail já está cadastrado.",
    email_address_invalid: "Informe um e-mail válido.",
    weak_password: "Escolha uma senha mais forte.",
    same_password: "A nova senha precisa ser diferente da atual.",
    invalid_credentials: "E-mail ou senha inválidos.",
    email_not_confirmed: "Confirme seu e-mail pelo link que enviamos.",
    over_request_rate_limit: "Muitas tentativas. Tente novamente mais tarde.",
    over_email_send_rate_limit: "Muitos e-mails enviados. Tente mais tarde.",
    captcha_failed: "Confirme que você não é um robô.",
};

export function getErrorMessage(error: unknown): string {
    if (!isAuthError(error)) {
        return "Ocorreu um erro inesperado. Tente novamente.";
    }

    return (
        MESSAGES[error.code ?? ""] ?? "Não foi possível concluir a operação."
    );
}
