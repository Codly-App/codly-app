// Molduras de avatar que a pessoa pode escolher no perfil, destravadas pelo XP total.
// O custo deve ser igual ao de config/avatar-frames.ts da API, que confere antes de salvar.
import type { AvatarFrameId } from "@/types/settings";

export const AVATAR_FRAME_OPTIONS: {
    id: AvatarFrameId;
    label: string;
    cost: number;
}[] = [
    { id: "auto", label: "Automática", cost: 0 },
    { id: "none", label: "Sem moldura", cost: 0 },
    { id: "bronze", label: "Bronze", cost: 2000 },
    { id: "prata", label: "Prata", cost: 4500 },
    { id: "ouro", label: "Ouro", cost: 9500 },
    { id: "diamante", label: "Diamante", cost: 14500 },
];
