// Salva as configurações pela API, mostrando a mudança na hora.
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { SETTINGS_KEY } from "@/hooks/useSettings";
import { SUMMARY_KEY } from "@/hooks/useSummary";
import { api } from "@/lib/api";
import type { SettingsPatch, UserSettings } from "@/types/settings";

function applyPatch(
    settings: UserSettings,
    patch: SettingsPatch,
): UserSettings {
    return {
        privacy: { ...settings.privacy, ...patch.privacy },
        preferences: { ...settings.preferences, ...patch.preferences },
        onboarding: { ...settings.onboarding, ...patch.onboarding },
        notifications: { ...settings.notifications, ...patch.notifications },
    };
}

export function useUpdateSettings() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (patch: SettingsPatch) => {
            const { data } = await api.patch<UserSettings>(
                "/me/settings",
                patch,
            );

            if (patch.onboarding?.completed && !data?.onboarding?.completed) {
                throw new Error("A API não confirmou a gravação.");
            }
        },
        onMutate: async (patch) => {
            await queryClient.cancelQueries({ queryKey: SETTINGS_KEY });
            const previous =
                queryClient.getQueryData<UserSettings>(SETTINGS_KEY);
            if (previous) {
                queryClient.setQueryData(
                    SETTINGS_KEY,
                    applyPatch(previous, patch),
                );
            }
            return { previous };
        },
        onError: (_error, _patch, context) => {
            if (context?.previous) {
                queryClient.setQueryData(SETTINGS_KEY, context.previous);
            }
        },
        onSettled: () =>
            Promise.all([
                queryClient.invalidateQueries({ queryKey: SETTINGS_KEY }),
                queryClient.invalidateQueries({ queryKey: SUMMARY_KEY }),
            ]),
    });
}
