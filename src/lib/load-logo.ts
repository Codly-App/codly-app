// Carrega a logo do Codly como imagem, pronta para desenhar num canvas.

export function loadLogo() {
    return new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();

        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = "/icons/logo.png";
    });
}
