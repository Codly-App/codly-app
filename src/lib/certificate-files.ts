// Monta o PNG e o PDF do certificado (ou de qualquer canvas A4), prontos para baixar.
import { saveBlob } from "@/lib/share-image";

export function savePng(canvas: HTMLCanvasElement, name: string) {
    canvas.toBlob((blob) => blob && saveBlob(blob, `${name}.png`), "image/png");
}

// PDF de uma página A4 com a imagem do canvas ocupando a folha toda, deitada ou em pé
// conforme o formato do canvas (certificado é deitado, relatório é em pé).
export function pdfBlob(canvas: HTMLCanvasElement): Blob {
    const jpeg = atob(canvas.toDataURL("image/jpeg", 0.95).split(",")[1]);
    const long = 842;
    const landscape = canvas.width >= canvas.height;
    const width = landscape
        ? long
        : Math.round((long * canvas.width) / canvas.height);
    const height = landscape
        ? Math.round((long * canvas.height) / canvas.width)
        : long;
    const draw = `q ${width} 0 0 ${height} 0 0 cm /Im0 Do Q`;
    const image = `/Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length}`;
    const objects = [
        "<< /Type /Catalog /Pages 2 0 R >>",
        "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${width} ${height}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`,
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

    return new Blob([bytes], { type: "application/pdf" });
}

export function savePdf(canvas: HTMLCanvasElement, name: string) {
    saveBlob(pdfBlob(canvas), `${name}.pdf`);
}
