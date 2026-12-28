// Escolhe a voz do professor: em português, masculina se o aparelho tiver, e a mais natural.
const MALE =
    /antonio|daniel|donato|fabio|felipe|humberto|julio|nicolau|ricardo|valerio|-x-ptd|\bmale\b|masculin/i;
const NATURAL = /natural|neural|enhanced|premium|online|-network/i;

interface Voice {
    name: string;
    voiceURI: string;
    lang: string;
    localService: boolean;
}

const label = (voice: Voice) => `${voice.name} ${voice.voiceURI}`;

export function chooseVoice<T extends Voice>(voices: readonly T[]) {
    const online = navigator.onLine;
    const score = (voice: T) =>
        (MALE.test(label(voice)) ? 8 : 0) +
        (voice.lang.replace("_", "-").toLowerCase() === "pt-br" ? 4 : 0) +
        (NATURAL.test(label(voice)) && online ? 2 : 0) +
        (voice.localService || online ? 1 : 0);

    return voices
        .filter((voice) => voice.lang.toLowerCase().startsWith("pt"))
        .sort((a, b) => score(b) - score(a))[0];
}
