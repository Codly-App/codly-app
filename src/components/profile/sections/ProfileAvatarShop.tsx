// Loja de molduras do avatar: destrava com o XP total e escolhe qual usar.
"use client";

import { AvatarFrameOption } from "@/components/profile/components/AvatarFrameOption";
import { AVATAR_FRAME_OPTIONS } from "@/components/profile/data/avatar-frames";
import { SettingsGroup } from "@/components/ui/display/SettingsGroup";
import { useSettings } from "@/hooks/useSettings";
import { useUpdateSettings } from "@/hooks/useUpdateSettings";

interface ProfileAvatarShopProps {
    readonly name: string;
    readonly picture: string | null;
    readonly level: number;
    readonly xp: number;
}

export function ProfileAvatarShop({
    name,
    picture,
    level,
    xp,
}: ProfileAvatarShopProps) {
    const { data } = useSettings();
    const update = useUpdateSettings();
    const selected = data.preferences.avatarFrame;

    return (
        <SettingsGroup title="Molduras do avatar">
            <div className="grid grid-cols-3 gap-2 p-4">
                {AVATAR_FRAME_OPTIONS.map(({ id, label, cost }) => (
                    <AvatarFrameOption
                        key={id}
                        name={name}
                        src={picture}
                        level={level}
                        id={id}
                        label={label}
                        cost={cost}
                        unlocked={xp >= cost}
                        selected={selected === id}
                        onSelect={() =>
                            update.mutate({ preferences: { avatarFrame: id } })
                        }
                    />
                ))}
            </div>
            {update.isError && (
                <p role="alert" className="px-4 pb-3 text-sm text-danger">
                    Não foi possível salvar a moldura.
                </p>
            )}
        </SettingsGroup>
    );
}
