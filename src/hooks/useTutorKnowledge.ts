// Busca na API a teoria já liberada de um curso, para o Tutor Codly responder.
import { useQuery } from "@tanstack/react-query";
import type { TutorKnowledge } from "@/components/tutor/types";
import { api } from "@/lib/api";

export function useTutorKnowledge(courseId: string | null) {
    return useQuery({
        queryKey: ["tutor", courseId],
        staleTime: 5 * 60 * 1000,
        enabled: Boolean(courseId),
        queryFn: async () =>
            (await api.get<TutorKnowledge>(`/me/courses/${courseId}/tutor`))
                .data,
    });
}
