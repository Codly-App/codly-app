import { isAxiosError } from "axios";

/** Mensagem da API (ou, sem conexão, um aviso de internet) para mostrar ao usuário. */
export function apiErrorMessage(error: unknown, fallback: string): string {
    if (!isAxiosError<{ message?: string }>(error)) return fallback;

    if (!error.response) {
        return "Sem conexão com o servidor. Verifique sua internet.";
    }

    return error.response.data?.message ?? fallback;
}
