// Configuração do Capacitor, que transforma o app em aplicativo de Android e iPhone.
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
    plugins: {
        // O plugin só abre a tela do Google; quem termina o login é o Firebase do app
        FirebaseAuthentication: {
            skipNativeAuth: true,
            providers: ["google.com"],
        },
        LocalNotifications: {
            smallIcon: "ic_stat_codly",
            iconColor: "#7C3AED",
        },
        FirebaseMessaging: {
            presentationOptions: ["alert", "badge", "sound"],
        },
    },
    experimental: {
        ios: {
            spm: {
                swiftToolsVersion: "6.1",
                packageTraits: {
                    "@capacitor-firebase/authentication": ["Google"],
                },
                packageOptions: {
                    "@capacitor-firebase/authentication": { symlink: true },
                    "@capacitor-firebase/messaging": { symlink: true },
                },
            },
        },
    },
};

export default config;
