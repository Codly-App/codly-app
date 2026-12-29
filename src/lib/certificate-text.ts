// Escreve textos centralizados e linhas finas no certificado.
import { certificateColor, WIDTH } from "@/lib/certificate-frame";

interface TextStyle {
    size: number;
    color?: string;
    weight?: number;
    x?: number;
    spacing?: number;
    maxWidth?: number;
}

// Diminui a letra até o texto caber, para nomes e títulos grandes.
export function write(
    ctx: CanvasRenderingContext2D,
    text: string,
    y: number,
    {
        size,
        color = "ink",
        weight = 400,
        x = WIDTH / 2,
        spacing = 0,
        maxWidth = WIDTH - 320,
    }: TextStyle,
) {
    const family = getComputedStyle(document.body).fontFamily;
    let fitted = size;

    ctx.letterSpacing = `${spacing}px`;
    do {
        ctx.font = `${weight} ${fitted}px ${family}`;
        fitted -= 2;
    } while (ctx.measureText(text).width > maxWidth && fitted > 16);

    ctx.fillStyle = certificateColor(color);
    ctx.textAlign = "center";
    ctx.fillText(text, x, y);
}

export function goldLine(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    size: number,
) {
    ctx.fillStyle = certificateColor("gold");
    ctx.fillRect(x - size / 2, y, size, 2);
}
