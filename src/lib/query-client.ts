// Configuração padrão do React Query, que busca e guarda os dados da API.
import { QueryClient } from "@tanstack/react-query";

export function makeQueryClient() {
    return new QueryClient({
        defaultOptions: {
            queries: {
                staleTime: 60_000,
                gcTime: 24 * 60 * 60 * 1000,
                retry: 1,
                refetchOnWindowFocus: false,
            },
        },
    });
}
