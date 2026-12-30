// Gera a logo e os ícones de cada cor do tema, trocando as cores da logo oficial roxa.
// Rode de novo se a logo mudar, depois do generate-app-icons.mjs.
import { readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const RES = "android/app/src/main/res";
const DENSITIES = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
const PURPLE = ["#8b5cf6", "#7c3aed", "#5b21b6", "#2e1065"];
const COLORS = {
    blue: ["#3b82f6", "#2563eb", "#1e40af", "#172554"],
    green: ["#10b981", "#059669", "#065f46", "#022c22"],
    gray: ["#6b7280", "#4b5563", "#374151", "#111827"],
    yellow: ["#facc15", "#eab308", "#a16207", "#422006"],
    cyberpunk: ["#e879f9", "#c026d3", "#86198f", "#4a044e"],
    reino: ["#fb7185", "#e11d48", "#9f1239", "#4c0519"],
    aurora: ["#2dd4bf", "#0d9488", "#115e59", "#042f2e"],
    floresta: ["#a3e635", "#65a30d", "#3f6212", "#1a2e05"],
    inferno: ["#f87171", "#dc2626", "#991b1b", "#450a0a"],
};

const logo = readFileSync("public/icons/logo.svg", "utf8");
const png = (svg, size, file) =>
    sharp(Buffer.from(svg)).resize(size).png().toFile(file);

for (const [color, shades] of Object.entries(COLORS)) {
    const svg = PURPLE.reduce(
        (text, old, i) => text.replaceAll(old, shades[i]),
        logo,
    );
    const full = svg
        .replace(
            /<circle [^>]*\/>/,
            '<rect width="512" height="512" fill="url(#sphere)"/><g transform="translate(46 46) scale(0.82)">',
        )
        .replace("</svg>", "</g></svg>");

    writeFileSync(`public/icons/logo-${color}.svg`, svg);
    await png(svg, 192, `public/icons/icon-192-${color}.png`);

    for (const [density, scale] of Object.entries(DENSITIES)) {
        const folder = `${RES}/mipmap-${density}`;

        await png(svg, 48 * scale, `${folder}/ic_launcher_${color}.png`);
        await png(svg, 48 * scale, `${folder}/ic_launcher_round_${color}.png`);
        await png(
            full,
            108 * scale,
            `${folder}/ic_launcher_foreground_${color}.png`,
        );
    }

    for (const name of ["ic_launcher", "ic_launcher_round"]) {
        writeFileSync(
            `${RES}/mipmap-anydpi-v26/${name}_${color}.xml`,
            `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@mipmap/ic_launcher_foreground_${color}"/>
    <foreground android:drawable="@mipmap/ic_launcher_foreground_${color}"/>
</adaptive-icon>
`,
        );
    }
}

console.log("Ícones das cores gerados.");
