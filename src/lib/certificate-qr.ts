// Desenha no certificado o QR code que abre a página de conferência no celular.
import qrcode from "qrcode-generator";
import { certificateColor } from "@/lib/certificate-frame";

export function drawQrCode(
    ctx: CanvasRenderingContext2D,
    text: string,
    centerX: number,
    top: number,
    size: number,
) {
    const code = qrcode(0, "M");

    code.addData(text);
    code.make();

    const count = code.getModuleCount();
    const cell = Math.floor(size / count);
    const left = Math.round(centerX - (cell * count) / 2);

    ctx.fillStyle = certificateColor("ink");

    for (let row = 0; row < count; row++) {
        for (let column = 0; column < count; column++) {
            if (code.isDark(row, column)) {
                ctx.fillRect(
                    left + column * cell,
                    top + row * cell,
                    cell,
                    cell,
                );
            }
        }
    }
}
