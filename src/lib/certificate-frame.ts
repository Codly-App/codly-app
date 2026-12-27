// Desenha o fundo do certificado: papel, molduras, cantos e o selo.
export const WIDTH = 1754;
export const HEIGHT = 1240;

export function certificateColor(name: string) {
    return getComputedStyle(document.documentElement)
        .getPropertyValue(`--cert-${name}`)
        .trim();
}

function border(
    ctx: CanvasRenderingContext2D,
    inset: number,
    width: number,
    color: string,
) {
    ctx.lineWidth = width;
    ctx.strokeStyle = certificateColor(color);
    ctx.strokeRect(inset, inset, WIDTH - inset * 2, HEIGHT - inset * 2);
}

function corner(ctx: CanvasRenderingContext2D, x: number, y: number) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = certificateColor("accent");
    ctx.fillRect(-26, -26, 52, 52);
    ctx.fillStyle = certificateColor("gold");
    ctx.fillRect(-12, -12, 24, 24);
    ctx.restore();
}

export function drawFrame(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = certificateColor("paper");
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
    border(ctx, 44, 18, "accent");
    border(ctx, 68, 3, "gold");
    border(ctx, 80, 1, "gold");

    for (const x of [56, WIDTH - 56]) {
        for (const y of [56, HEIGHT - 56]) corner(ctx, x, y);
    }
}

export function drawSeal(ctx: CanvasRenderingContext2D, x: number, y: number) {
    for (const [radius, color] of [
        [86, "gold"],
        [76, "paper"],
        [68, "accent"],
    ] as const) {
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = certificateColor(color);
        ctx.fill();
    }

    ctx.beginPath();
    ctx.moveTo(x - 28, y + 2);
    ctx.lineTo(x - 8, y + 24);
    ctx.lineTo(x + 32, y - 22);
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.strokeStyle = certificateColor("paper");
    ctx.stroke();
}
