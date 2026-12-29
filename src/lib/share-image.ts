// Baixa ou compartilha um arquivo gerado no aparelho (imagem ou PDF), pelo sistema quando possível.

export function saveBlob(blob: Blob, name: string) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = name;
    link.click();
    URL.revokeObjectURL(url);
}

export async function shareBlob(blob: Blob, name: string, text: string) {
    const file = new File([blob], name, { type: blob.type });

    if (navigator.canShare?.({ files: [file] })) {
        try {
            await navigator.share({ files: [file], text });
            return;
        } catch {
            // a pessoa cancelou o compartilhamento; baixa o arquivo
        }
    }
    saveBlob(blob, name);
}

export function pngBlob(canvas: HTMLCanvasElement) {
    return new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png"),
    );
}
