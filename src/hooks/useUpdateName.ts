// Troca o nome do usuário pela API.
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { supabase } from "@/lib/supabase/client";

export function useUpdateName() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (name: string) => {
            const { data } = await api.patch("/me", { name });
            await supabase.auth.refreshSession();
            return data;
        },
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: ["profile"] }),
    });
}
