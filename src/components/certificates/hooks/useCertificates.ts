// Cursos do aluno com o andamento e o certificado, e a ação de emitir.
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { CourseCertificate } from "@/components/certificates/types";
import { api } from "@/lib/api";

const KEY = ["certificates"];

export function useCertificates() {
    return useQuery({
        queryKey: KEY,
        queryFn: async () =>
            (await api.get<CourseCertificate[]>("/me/certificates")).data,
    });
}

export function useIssueCertificate() {
    const client = useQueryClient();

    return useMutation({
        mutationFn: (courseId: string) =>
            api.post(`/me/certificates/${courseId}`),
        onSuccess: () => client.invalidateQueries({ queryKey: KEY }),
    });
}
