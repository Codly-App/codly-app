// Tipos das configurações do usuário: privacidade, preferências e notificações.
export type DailyGoalXp = 20 | 50 | 100;

export interface PrivacySettings {
    showOnlineStatus: boolean;
    showCurrentCourse: boolean;
    showInRanking: boolean;
    showStreak: boolean;
    allowFriendRequests: boolean;
    showLastSeen: boolean;
}

export type ColorTheme =
    | "purple"
    | "blue"
    | "green"
    | "gray"
    | "yellow"
    | "cyberpunk"
    | "reino"
    | "aurora"
    | "floresta"
    | "inferno";

export type AvatarFrameId =
    | "auto"
    | "none"
    | "bronze"
    | "prata"
    | "ouro"
    | "diamante";

export interface PreferenceSettings {
    colorTheme: ColorTheme;
    avatarFrame: AvatarFrameId;
    dailyGoalXp: DailyGoalXp;
    soundEffects: boolean;
    reduceMotion: boolean;
}

export type OnboardingGoal = "career" | "school" | "hobby";

export type OnboardingExperience = "none" | "some" | "experienced";

export interface OnboardingSettings {
    completed: boolean;
    goal: OnboardingGoal;
    experience: OnboardingExperience;
}

export interface NotificationSettings {
    dailyReminder: boolean;
    achievements: boolean;
    friendActivity: boolean;
}

export interface UserSettings {
    privacy: PrivacySettings;
    preferences: PreferenceSettings;
    onboarding: OnboardingSettings;
    notifications: NotificationSettings;
}

export type SettingsPatch = {
    [K in keyof UserSettings]?: Partial<UserSettings[K]>;
};

export type BooleanKeys<T> = {
    [K in keyof T]: T[K] extends boolean ? K : never;
}[keyof T];

export interface ToggleOption<K extends string> {
    key: K;
    label: string;
    description: string;
}
