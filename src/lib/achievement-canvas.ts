// Monta o card de uma conquista num canvas quadrado, pronto para compartilhar.
import { certificateColor } from "@/lib/certificate-frame";
import { goldLine, write } from "@/lib/certificate-text";
import { loadLogo } from "@/lib/load-logo";

export const ACHIEVEMENT_WIDTH = 1080;
export const ACHIEVEMENT_HEIGHT = 1350;

export interface AchievementCardData {
    userName: string;
    title: string;
    description: string;
}

function drawFrame(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = certificateColor("paper");
    ctx.fillRect(0, 0, ACHIEVEMENT_WIDTH, ACHIEVEMENT_HEIGHT);
    ctx.lineWidth = 14;
    ctx.strokeStyle = certificateColor("accent");
    ctx.strokeRect(36, 36, ACHIEVEMENT_WIDTH - 72, ACHIEVEMENT_HEIGHT - 72);
    ctx.lineWidth = 3;
    ctx.strokeStyle = certificateColor("gold");
    ctx.strokeRect(54, 54, ACHIEVEMENT_WIDTH - 108, ACHIEVEMENT_HEIGHT - 108);
}

export async function drawAchievementCard(
    canvas: HTMLCanvasElement,
    data: AchievementCardData,
) {
    const [logo] = await Promise.all([loadLogo(), document.fonts.ready]);
    canvas.width = ACHIEVEMENT_WIDTH;
    canvas.height = ACHIEVEMENT_HEIGHT;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const x = ACHIEVEMENT_WIDTH / 2;
    const maxWidth = ACHIEVEMENT_WIDTH - 180;
    const style = { x, maxWidth };

    drawFrame(ctx);
    ctx.drawImage(logo, x - 62, 110, 124, 124);
    write(ctx, "CODLY", 290, {
        size: 32,
        weight: 700,
        color: "accent",
        spacing: 12,
        ...style,
    });
    ctx.font = "150px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("🏆", x, 500);
    write(ctx, "CONQUISTA DESBLOQUEADA", 600, {
        size: 34,
        weight: 700,
        color: "muted",
        spacing: 4,
        ...style,
    });
    goldLine(ctx, x, 630, 240);
    write(ctx, data.title, 740, { size: 60, weight: 700, ...style });
    write(ctx, data.description, 820, { size: 30, color: "muted", ...style });
    write(ctx, `${data.userName} · Codly`, 1240, {
        size: 30,
        weight: 600,
        color: "accent",
        ...style,
    });
}
