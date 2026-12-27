// Desenha o fundo do certificado: papel, molduras, e cantos.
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
