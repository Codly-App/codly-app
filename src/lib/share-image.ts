// Compartilha a imagem de um canvas pelo sistema, ou baixa se não for possível.
import { savePng } from "@/lib/certificate-files";

export async function shareCanvas(
    canvas: HTMLCanvasElement,
    name: string,
    text: string,
) {
    const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png"),
    );

    if (!blob) return;

    const file = new File([blob], `${name}.png`, { type: "image/png" });

    if (navigator.canShare?.({ files: [file] })) {
        try {
            await navigator.share({ files: [file], text });
            return;
        } catch {
            // a pessoa cancelou o compartilhamento; baixa a imagem
        }
    }
    savePng(canvas, name);
}
