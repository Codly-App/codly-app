import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import type { UserSettings } from "@/types/settings";

export const SETTINGS_KEY = ["settings"];

export const DEFAULT_SETTINGS: UserSettings = {
    privacy: {
        showOnlineStatus: true,
        showCurrentCourse: true,
        showInRanking: true,
        showStreak: true,
        allowFriendRequests: true,
    },
    preferences: {
        dailyGoalXp: 50,
        soundEffects: true,
        reduceMotion: false,
    },
    // Começa como concluído para ninguém ser levado ao onboarding antes de carregar
    onboarding: { completed: true, goal: "career", experience: "none" },
    notifications: {
        dailyReminder: true,
        achievements: true,
        friendActivity: true,
    },
};

/**
 * Completa a resposta da API com os valores padrão. Assim, se a API ainda não
 * conhece algum grupo (por exemplo, uma versão mais antiga), a tela nunca recebe `undefined`.
 */
function withDefaults(saved: Partial<UserSettings>): UserSettings {
    return {
        privacy: { ...DEFAULT_SETTINGS.privacy, ...saved.privacy },
        preferences: { ...DEFAULT_SETTINGS.preferences, ...saved.preferences },
        onboarding: { ...DEFAULT_SETTINGS.onboarding, ...saved.onboarding },
        notifications: {
            ...DEFAULT_SETTINGS.notifications,
            ...saved.notifications,
        },
    };
}

export function useSettings() {
    return useQuery({
        queryKey: SETTINGS_KEY,
        queryFn: async () =>
            withDefaults(
                (await api.get<Partial<UserSettings>>("/me/settings")).data,
            ),
        initialData: DEFAULT_SETTINGS,
        initialDataUpdatedAt: 0,
    });
}
