import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
    // Identificador do app nas lojas: depois de publicar, não dá para mudar
    appId: "br.app.codly",
    appName: "Codly",
    // Pasta gerada pelo `npm run build` (exportação estática do Next)
    webDir: "out",
    server: {
        // O app Android abre em https://localhost (a API libera essa origem no CORS)
        androidScheme: "https",
    },
};

export default config;
