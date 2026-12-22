// Gera os ícones e as telas de abertura do Android e do iPhone a partir da logo oficial.
// Rode de novo se a logo mudar. Usa o `sharp`, que já vem instalado junto com o Next.
import { readdirSync, writeFileSync } from "node:fs";
import sharp from "sharp";

const LOGO = "public/icons/logo.png";
const FULL = "public/icons/icon-maskable-512.png";
const SPLASH_BACKGROUND = "#f8f7ff";
const RES = "android/app/src/main/res";
const IOS = "ios/App/App/Assets.xcassets";
const DENSITIES = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };

for (const [density, scale] of Object.entries(DENSITIES)) {
    const folder = `${RES}/mipmap-${density}`;

    for (const name of ["ic_launcher", "ic_launcher_round"]) {
        await sharp(LOGO)
            .resize(48 * scale)
            .png()
            .toFile(`${folder}/${name}.png`);
    }

    await sharp(FULL)
        .resize(108 * scale)
        .png()
        .toFile(`${folder}/ic_launcher_foreground.png`);
}

writeFileSync(
    `${RES}/values/ic_launcher_background.xml`,
    `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#7C3AED</color>
</resources>
`,
);

async function splash(path) {
    const { width, height } = await sharp(path).metadata();
    const size = Math.round(Math.min(width, height) * 0.3);
    const logo = await sharp(LOGO).resize(size).png().toBuffer();
    const image = await sharp({
        create: { width, height, channels: 3, background: SPLASH_BACKGROUND },
    })
        .composite([{ input: logo, gravity: "center" }])
        .png()
        .toBuffer();

    writeFileSync(path, image);
}

for (const folder of readdirSync(RES).filter((name) =>
    name.startsWith("drawable"),
)) {
    if (readdirSync(`${RES}/${folder}`).includes("splash.png")) {
        await splash(`${RES}/${folder}/splash.png`);
    }
}

for (const file of readdirSync(`${IOS}/Splash.imageset`)) {
    if (file.endsWith(".png")) await splash(`${IOS}/Splash.imageset/${file}`);
}

await sharp(FULL)
    .resize(1024)
    .flatten({ background: "#7C3AED" })
    .png()
    .toFile(`${IOS}/AppIcon.appiconset/AppIcon-512@2x.png`);

console.log("Ícones e telas de abertura gerados.");
