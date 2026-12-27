// Busca na API o certificado de um código. Não precisa de login.
import { useQuery } from "@tanstack/react-query";
import type { Certificate } from "@/components/certificates/types";
import { api } from "@/lib/api";

export function useVerifiedCertificate(code: string) {
    return useQuery({
        queryKey: ["certificate", code],
        enabled: code.length > 0,
        retry: false,
        queryFn: async () =>
            (await api.get<Certificate>(`/certificates/${code}`)).data,
    });
}
