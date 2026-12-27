// Salva o certificado como imagem (PNG) ou PDF, montado no próprio aparelho.
function save(blob: Blob, name: string) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = name;
    link.click();
    URL.revokeObjectURL(url);
}

export function savePng(canvas: HTMLCanvasElement, name: string) {
    canvas.toBlob((blob) => blob && save(blob, `${name}.png`), "image/png");
}

// PDF de uma página A4 deitada com a imagem do certificado ocupando a folha toda.
export function savePdf(canvas: HTMLCanvasElement, name: string) {
    const jpeg = atob(canvas.toDataURL("image/jpeg", 0.95).split(",")[1]);
    const draw = "q 842 0 0 595 0 0 cm /Im0 Do Q";
    const image = `/Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length}`;
    const objects = [
        "<< /Type /Catalog /Pages 2 0 R >>",
        "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>",
        `<< ${image} >>\nstream\n${jpeg}\nendstream`,
        `<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`,
    ];
    let pdf = "%PDF-1.4\n";
    const offsets = objects.map((body, index) => {
        const offset = pdf.length;

        pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
        return `${String(offset).padStart(10, "0")} 00000 n \n`;
    });
    const start = pdf.length;
    const size = objects.length + 1;

    pdf += `xref\n0 ${size}\n0000000000 65535 f \n${offsets.join("")}`;
    pdf += `trailer\n<< /Size ${size} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`;

    const bytes = Uint8Array.from(pdf, (char) => char.charCodeAt(0));

    save(new Blob([bytes], { type: "application/pdf" }), `${name}.pdf`);
}
