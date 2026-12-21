// Busca na API a lista de cursos do usuário.
import { useQuery } from "@tanstack/react-query";
import type { Course } from "@/components/courses/types";
import { api } from "@/lib/api";

export const COURSES_KEY = ["courses"];

export function useCourses() {
    return useQuery({
        queryKey: COURSES_KEY,
        queryFn: async () => (await api.get<Course[]>("/courses")).data,
    });
}
