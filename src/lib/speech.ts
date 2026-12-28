// Lê textos em voz alta com a voz do aparelho: pelo plugin no app e pelo navegador na web.
// Nada é enviado à API do Codly.

import { Capacitor } from "@capacitor/core";
import { TextToSpeech } from "@capacitor-community/text-to-speech";
import { chooseVoice } from "@/lib/speech-voice";

const current = { request: 0 };

const isNative = () => Capacitor.isNativePlatform();

const sentencesOf = (text: string) =>
    text
        .match(/[^.!?\n]+[.!?]*/g)
        ?.map((part) => part.trim())
        .filter(Boolean) ?? [];

export function canSpeak() {
    if (typeof window === "undefined") return false;

    return isNative() || "speechSynthesis" in window;
}

export function prepareVoices() {
    if (!isNative() && canSpeak()) window.speechSynthesis.getVoices();
}

async function speakNative(paragraphs: string[], request: number) {
    const { voices } = await TextToSpeech.getSupportedVoices();
    const voice = chooseVoice(voices);

    await TextToSpeech.stop();

    for (const text of paragraphs) {
        if (request !== current.request) return;

        await TextToSpeech.speak({
            text,
            lang: "pt-BR",
            voice: voice ? voices.indexOf(voice) : undefined,
        });
    }
}

function speakWeb(sentences: string[]) {
    const voice = chooseVoice(window.speechSynthesis.getVoices());

    window.speechSynthesis.cancel();

    for (const sentence of sentences) {
        const utterance = new SpeechSynthesisUtterance(sentence);

        utterance.lang = "pt-BR";
        utterance.voice = voice ?? null;
        window.speechSynthesis.speak(utterance);
    }
}

export function speak(text: string) {
    current.request += 1;

    if (!isNative()) return speakWeb(sentencesOf(text));

    const paragraphs = text.split(/\n+/).filter((part) => part.trim());

    speakNative(paragraphs, current.request).catch(() => undefined);
}

export function stopSpeaking() {
    current.request += 1;

    if (!canSpeak()) return;

    if (isNative()) TextToSpeech.stop().catch(() => undefined);
    else window.speechSynthesis.cancel();
}
