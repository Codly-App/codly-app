// Monta o certificado inteiro num canvas em alta resolução (formato A4 deitado).
import type { Certificate } from "@/components/certificates/types";
import { drawFrame, HEIGHT, WIDTH } from "@/lib/certificate-frame";
import { certificateLink } from "@/lib/certificate-link";
import { drawQrCode } from "@/lib/certificate-qr";
import { goldLine, write } from "@/lib/certificate-text";

function loadLogo() {
    return new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();

        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = "/icons/logo.png";
    });
}

function drawFooter(ctx: CanvasRenderingContext2D, data: Certificate) {
    const date = new Date(data.issuedAt).toLocaleDateString("pt-BR", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "America/Sao_Paulo",
    });

    for (const [x, value, label] of [
        [440, date, "Data de emissão"],
        [WIDTH - 440, "Codly", "Plataforma de ensino de programação"],
    ] as const) {
        write(ctx, value, 975, { size: 32, weight: 600, x });
        goldLine(ctx, x, 995, 420);
        write(ctx, label, 1032, { size: 22, color: "muted", x });
    }

    drawQrCode(ctx, certificateLink(data.code), WIDTH / 2, 865, 185);
    write(ctx, "Aponte a câmera para conferir", 1070, {
        size: 20,
        color: "muted",
    });
    write(ctx, `Código de verificação: ${data.code}`, 1105, {
        size: 22,
        weight: 600,
    });
    const address = certificateLink(data.code).replace("https://", "");
    write(ctx, address, 1140, { size: 20, color: "muted" });
}

export async function drawCertificate(
    canvas: HTMLCanvasElement,
    data: Certificate,
) {
    const [logo] = await Promise.all([loadLogo(), document.fonts.ready]);
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const muted = { size: 30, color: "muted" };
    const lessons = `com carga horária de ${data.hours} horas, entre teoria e prática`;

    drawFrame(ctx);
    ctx.drawImage(logo, WIDTH / 2 - 62, 122, 124, 124);
    write(ctx, "CODLY", 292, {
        size: 34,
        weight: 700,
        color: "accent",
        spacing: 14,
    });
    write(ctx, "CERTIFICADO DE CONCLUSÃO", 390, {
        size: 58,
        weight: 700,
        spacing: 8,
    });
    write(ctx, "Certificamos que", 470, muted);
    write(ctx, data.userName, 575, { size: 84, weight: 600, color: "accent" });
    goldLine(ctx, WIDTH / 2, 608, 900);
    write(ctx, "concluiu com êxito o curso", 678, muted);
    write(ctx, data.courseTitle, 758, { size: 54, weight: 700 });
    write(ctx, lessons, 822, { size: 28, color: "muted" });
    drawFooter(ctx, data);
}
