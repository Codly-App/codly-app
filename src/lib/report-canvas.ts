// Monta o relatório de progresso (para pais e professores) num canvas A4 retrato.
import type { HistoryEntry } from "@/components/history/types";
import { certificateColor } from "@/lib/certificate-frame";
import { goldLine, write } from "@/lib/certificate-text";
import { loadLogo } from "@/lib/load-logo";
import type { UserSummary } from "@/types/summary";

export const REPORT_WIDTH = 1240;
export const REPORT_HEIGHT = 1754;
const REPORT_DAYS = 30;

export interface ReportData {
    userName: string;
    summary: UserSummary;
    history: HistoryEntry[];
}

function recentStudySummary(history: HistoryEntry[]) {
    const since = Date.now() - REPORT_DAYS * 24 * 60 * 60 * 1000;
    const recent = history.filter(
        (entry) => new Date(entry.completedAt).getTime() >= since,
    );
    const days = new Set(
        recent.map((entry) => new Date(entry.completedAt).toDateString()),
    );

    return {
        days: days.size,
        xp: recent.reduce((sum, entry) => sum + entry.xp, 0),
        lessons: recent.length,
    };
}

export async function drawReport(canvas: HTMLCanvasElement, data: ReportData) {
    const [logo] = await Promise.all([loadLogo(), document.fonts.ready]);
    canvas.width = REPORT_WIDTH;
    canvas.height = REPORT_HEIGHT;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const { summary, history, userName } = data;
    const recent = recentStudySummary(history);
    const unlocked = summary.achievements.filter((item) => item.unlocked);
    const date = new Date().toLocaleDateString("pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
    const x = REPORT_WIDTH / 2;
    const style = { x, maxWidth: REPORT_WIDTH - 220 };

    ctx.fillStyle = certificateColor("paper");
    ctx.fillRect(0, 0, REPORT_WIDTH, REPORT_HEIGHT);
    ctx.lineWidth = 3;
    ctx.strokeStyle = certificateColor("gold");
    ctx.strokeRect(50, 50, REPORT_WIDTH - 100, REPORT_HEIGHT - 100);

    ctx.drawImage(logo, x - 50, 100, 100, 100);
    write(ctx, "CODLY", 240, {
        size: 28,
        weight: 700,
        color: "accent",
        spacing: 10,
        ...style,
    });
    write(ctx, "RELATÓRIO DE PROGRESSO", 300, {
        size: 42,
        weight: 700,
        ...style,
    });
    write(ctx, `${userName} · emitido em ${date}`, 345, {
        size: 24,
        color: "muted",
        ...style,
    });
    goldLine(ctx, x, 375, 300);

    let y = 450;

    const section = (title: string, lines: string[]) => {
        write(ctx, title, y, { size: 30, weight: 700, ...style });
        y += 50;
        for (const line of lines) {
            write(ctx, line, y, { size: 24, color: "muted", ...style });
            y += 44;
        }
        y += 24;
        goldLine(ctx, x, y, 220);
        y += 60;
    };

    section("Resumo geral", [
        `Nível ${summary.stats.level} · ${summary.stats.xp} XP total`,
        `${summary.stats.streak} dias seguidos · meta de hoje: ${summary.dailyGoal.earnedXp}/${summary.dailyGoal.targetXp} XP`,
    ]);
    section(`Últimos ${REPORT_DAYS} dias`, [
        `${recent.days} de ${REPORT_DAYS} dias estudados`,
        `${recent.lessons} lições concluídas · ${recent.xp} XP ganho`,
    ]);
    section(
        "Cursos em andamento",
        summary.courses.length > 0
            ? summary.courses.map(
                  (course) =>
                      `${course.title} — ${course.lessonsDone}/${course.lessonsTotal} lições`,
              )
            : ["Nenhum curso em andamento."],
    );
    section(
        "Conquistas desbloqueadas",
        unlocked.length > 0
            ? unlocked.map((item) => item.title)
            : ["Nenhuma conquista ainda."],
    );

    write(ctx, "codly.app", REPORT_HEIGHT - 70, {
        size: 22,
        color: "muted",
        ...style,
    });
}
