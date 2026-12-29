// Busca as configurações do usuário, com valores padrão enquanto carrega.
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
        showLastSeen: true,
    },
    preferences: {
        dailyGoalXp: 50,
        soundEffects: true,
        reduceMotion: false,
        colorTheme: "purple",
        avatarFrame: "auto",
    },
    onboarding: { completed: true, goal: "career", experience: "none" },
    notifications: {
        dailyReminder: true,
        achievements: true,
        friendActivity: true,
    },
};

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
