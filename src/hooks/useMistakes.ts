// Erros para revisar: busca na API a lista e avisa o que a pessoa errou ou acertou.
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";

export interface Mistake {
    courseId: string;
    lessonId: string;
    indices: number[];
}

export const MISTAKES_KEY = ["mistakes"];

export function useMistakes() {
    return useQuery({
        queryKey: MISTAKES_KEY,
        queryFn: async () => (await api.get<Mistake[]>("/me/mistakes")).data,
    });
}

export function reportMistakes(
    courseId: string,
    lessonId: string,
    indices: number[],
) {
    if (indices.length === 0) return;

    api.post(`/me/mistakes/${courseId}/${lessonId}`, { indices }).catch(
        () => undefined,
    );
}

export function resolveMistake(
    courseId: string,
    lessonId: string,
    index: number,
) {
    api.post(`/me/mistakes/${courseId}/${lessonId}/resolve`, {
        indices: [index],
    }).catch(() => undefined);
}
