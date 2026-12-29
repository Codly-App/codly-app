// Tela de perfil: junta cabeçalho, nível, números, conquistas e menu.
"use client";

import { DownloadReportButton } from "@/components/profile/components/DownloadReportButton";
import { PLAN_LABELS } from "@/components/profile/data/plan-labels";
import { ProfileAchievements } from "@/components/profile/sections/ProfileAchievements";
import { ProfileAvatarShop } from "@/components/profile/sections/ProfileAvatarShop";
import { ProfileColorTheme } from "@/components/profile/sections/ProfileColorTheme";
import { ProfileHeader } from "@/components/profile/sections/ProfileHeader";
import { ProfileHeatmap } from "@/components/profile/sections/ProfileHeatmap";
import { ProfileLearningGoal } from "@/components/profile/sections/ProfileLearningGoal";
import { ProfileLevelCard } from "@/components/profile/sections/ProfileLevelCard";
import { ProfileMenu } from "@/components/profile/sections/ProfileMenu";
import { ProfileStats } from "@/components/profile/sections/ProfileStats";
import { ProfileXpChart } from "@/components/profile/sections/ProfileXpChart";
import type { ProfileUser } from "@/components/profile/types";
import { LogoutButton } from "@/components/ui/buttons/LogoutButton";
import { AppShell } from "@/components/ui/navigation/AppShell";
import { useHistory } from "@/hooks/useHistory";
import { useProfile } from "@/hooks/useProfile";
import { useSettings } from "@/hooks/useSettings";
import { useSummary } from "@/hooks/useSummary";
import { getAuthUserInfo } from "@/lib/auth-user";

export function ProfileMain() {
    const { data, isError } = useSummary();
    const { data: profile } = useProfile();
    const { data: settings, dataUpdatedAt } = useSettings();
    const { data: history } = useHistory();
    const identity = {
        ...getAuthUserInfo(),
    };

    if (profile?.photoURL) identity.picture = profile.photoURL;

    const plan = data ? PLAN_LABELS[data.plan] : undefined;

    const user: ProfileUser | null = data
        ? { ...identity, plan: PLAN_LABELS[data.plan], ...data.stats }
        : null;

    return (
        <AppShell>
            <ProfileHeader
                user={{
                    ...identity,
                    plan,
                    level: data?.stats.level,
                    frame: settings.preferences.avatarFrame,
                }}
            />

            {user && data ? (
                <>
                    <ProfileStats user={user} />
                    <ProfileLevelCard user={user} />
                    <ProfileXpChart entries={history ?? []} />
                    <ProfileHeatmap entries={history ?? []} />
                    <ProfileAvatarShop
                        name={identity.name}
                        picture={identity.picture}
                        level={user.level}
                        xp={user.xp}
                    />
                    <ProfileAchievements
                        achievements={data.achievements}
                        userName={identity.name}
                    />
                    <DownloadReportButton
                        userName={identity.name}
                        summary={data}
                        history={history ?? []}
                    />
                </>
            ) : (
                <p
                    role={isError ? "alert" : "status"}
                    className={
                        isError
                            ? "text-sm text-danger"
                            : "text-sm text-foreground/70"
                    }
                >
                    {isError
                        ? "Não foi possível carregar seu progresso."
                        : "Carregando seu progresso..."}
                </p>
            )}

            {dataUpdatedAt > 0 && settings.onboarding.completed && (
                <ProfileLearningGoal settings={settings} />
            )}

            <ProfileColorTheme />
            <ProfileMenu />
            <LogoutButton />
        </AppShell>
    );
}
