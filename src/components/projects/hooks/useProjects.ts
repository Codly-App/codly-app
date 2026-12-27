// Andamento dos projetos guiados, lido e gravado pela API.
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SUMMARY_KEY } from "@/hooks/useSummary";
import { api } from "@/lib/api";

interface ProjectProgress {
    projectId: string;
    stepsDone: number;
}

const PROJECTS_KEY = ["projects"];

export function useProjectProgress() {
    return useQuery({
        queryKey: PROJECTS_KEY,
        queryFn: async () =>
            (await api.get<ProjectProgress[]>("/me/projects")).data,
    });
}

export function useSaveProjectStep(projectId: string) {
    const client = useQueryClient();

    return useMutation({
        mutationFn: async (stepsDone: number) =>
            (
                await api.put<{ xpEarned: number }>(
                    `/me/projects/${projectId}`,
                    { stepsDone },
                )
            ).data,
        onSuccess: () =>
            Promise.all([
                client.invalidateQueries({ queryKey: PROJECTS_KEY }),
                client.invalidateQueries({ queryKey: SUMMARY_KEY }),
            ]),
    });
}
