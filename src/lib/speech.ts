// Lê textos em voz alta com a voz do aparelho: pelo plugin no app e pelo navegador na web.
// Nada é enviado à API do Codly.

import { Capacitor } from "@capacitor/core";
import { TextToSpeech } from "@capacitor-community/text-to-speech";
import { chooseVoice } from "@/lib/speech-voice";

const RATE = 0.95;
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

async function speakNative(sentences: string[], request: number) {
    const { voices } = await TextToSpeech.getSupportedVoices();
    const { voice, pitch } = chooseVoice(voices);

    await TextToSpeech.stop();

    for (const text of sentences) {
        if (request !== current.request) return;

        await TextToSpeech.speak({
            text,
            lang: "pt-BR",
            rate: RATE,
            pitch,
            voice: voice ? voices.indexOf(voice) : undefined,
        });
    }
}

function speakWeb(sentences: string[]) {
    const { voice, pitch } = chooseVoice(window.speechSynthesis.getVoices());

    window.speechSynthesis.cancel();

    for (const sentence of sentences) {
        const utterance = new SpeechSynthesisUtterance(sentence);

        utterance.lang = "pt-BR";
        utterance.voice = voice ?? null;
        utterance.rate = RATE;
        utterance.pitch = pitch;
        window.speechSynthesis.speak(utterance);
    }
}

export function speak(text: string) {
    current.request += 1;

    if (!isNative()) return speakWeb(sentencesOf(text));

    speakNative(sentencesOf(text), current.request).catch(() => undefined);
}

export function stopSpeaking() {
    current.request += 1;

    if (!canSpeak()) return;

    if (isNative()) TextToSpeech.stop().catch(() => undefined);
    else window.speechSynthesis.cancel();
}
