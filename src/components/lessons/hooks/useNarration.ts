// Liga e desliga a narração da explicação. Começa desligada e para ao sair da tela.
import { useEffect, useState, useSyncExternalStore } from "react";
import { canSpeak, prepareVoices, speak, stopSpeaking } from "@/lib/speech";

const never = () => () => {};

export function useNarration(text: string) {
    const supported = useSyncExternalStore(never, canSpeak, () => false);
    const [listening, setListening] = useState(false);

    useEffect(() => {
        prepareVoices();

        return stopSpeaking;
    }, []);

    function toggle() {
        if (listening) stopSpeaking();
        else speak(text);

        setListening(!listening);
    }

    function follow(next: string) {
        if (listening) speak(next);
    }

    function stop() {
        stopSpeaking();
        setListening(false);
    }

    return { supported, listening, toggle, follow, stop };
}
