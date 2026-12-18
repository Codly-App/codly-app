import { useEffect, useState } from "react";

interface InstallPromptEvent extends Event {
    prompt: () => Promise<void>;
}

/** Controla o botão "Instalar app" (o navegador avisa quando dá para instalar). */
export function useInstallPrompt() {
    const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(
        null,
    );

    useEffect(() => {
        function onPrompt(event: Event) {
            event.preventDefault();
            setPromptEvent(event as InstallPromptEvent);
        }

        const onInstalled = () => setPromptEvent(null);

        window.addEventListener("beforeinstallprompt", onPrompt);
        window.addEventListener("appinstalled", onInstalled);

        return () => {
            window.removeEventListener("beforeinstallprompt", onPrompt);
            window.removeEventListener("appinstalled", onInstalled);
        };
    }, []);

    async function install() {
        if (!promptEvent) return;

        await promptEvent.prompt();
        setPromptEvent(null);
    }

    return { canInstall: promptEvent !== null, install };
}
