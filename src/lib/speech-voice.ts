// Escolhe a voz do professor: em português e, se o aparelho tiver, masculina.
const MALE =
    /antonio|daniel|donato|fabio|felipe|humberto|julio|nicolau|ricardo|valerio|-x-ptd|\bmale\b|masculin/i;
const NATURAL = /natural|neural|online|enhanced|premium/i;

interface Voice {
    name: string;
    voiceURI: string;
    lang: string;
}

const label = (voice: Voice) => `${voice.name} ${voice.voiceURI}`;

export function chooseVoice<T extends Voice>(voices: readonly T[]) {
    const score = (voice: T) =>
        (MALE.test(label(voice)) ? 4 : 0) +
        (voice.lang.replace("_", "-").toLowerCase() === "pt-br" ? 2 : 0) +
        (NATURAL.test(label(voice)) ? 1 : 0);
    const found = voices
        .filter((voice) => voice.lang.toLowerCase().startsWith("pt"))
        .sort((a, b) => score(b) - score(a))[0];

    return {
        voice: found,
        pitch: found && MALE.test(label(found)) ? 1 : 0.8,
    };
}
