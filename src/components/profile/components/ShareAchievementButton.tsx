// Botão que monta o card de uma conquista desbloqueada e compartilha a imagem.
"use client";

import { useRef } from "react";
import { FiShare2 } from "react-icons/fi";
import { IconButton } from "@/components/ui/buttons/IconButton";
import { drawAchievementCard } from "@/lib/achievement-canvas";
import { pngBlob, shareBlob } from "@/lib/share-image";
import type { Achievement } from "@/types/summary";

interface ShareAchievementButtonProps {
    readonly achievement: Achievement;
    readonly userName: string;
}

export function ShareAchievementButton({
    achievement,
    userName,
}: ShareAchievementButtonProps) {
    const canvas = useRef<HTMLCanvasElement>(null);
    const sharing = useRef(false);

    async function share() {
        if (!canvas.current || sharing.current) return;

        sharing.current = true;
        await drawAchievementCard(canvas.current, {
            userName,
            title: achievement.title,
            description: achievement.description,
        });
        const blob = await pngBlob(canvas.current);

        if (blob) {
            await shareBlob(
                blob,
                `conquista-codly-${achievement.id}.png`,
                `Desbloqueei "${achievement.title}" no Codly!`,
            );
        }
        sharing.current = false;
    }

    return (
        <>
            <canvas ref={canvas} className="hidden" aria-hidden />
            <IconButton
                icon={<FiShare2 aria-hidden />}
                label={`Compartilhar conquista ${achievement.title}`}
                onClick={share}
            />
        </>
    );
}
