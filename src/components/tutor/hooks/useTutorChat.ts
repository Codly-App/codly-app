// Conversa do Tutor Codly: guarda as mensagens e responde com o trecho da
// teoria mais parecido com a pergunta, por palavra-chave.
import { useState } from "react";
import type { TutorChunk, TutorMessage } from "@/components/tutor/types";
import { matchChunks } from "@/lib/tutor-match";

const FALLBACK =
    "Não encontrei isso no que você já estudou neste curso. Tenta perguntar de outro jeito ou escolhe um dos tópicos abaixo.";

function newMessage(from: TutorMessage["from"], text: string): TutorMessage {
    return { id: crypto.randomUUID(), from, text };
}

export function useTutorChat(chunks: TutorChunk[], courseName: string) {
    const [messages, setMessages] = useState<TutorMessage[]>(() => [
        newMessage(
            "tutor",
            `Oi! Sou o Tutor Codly. Pode perguntar sobre o que você já estudou em ${courseName}.`,
        ),
    ]);

    function ask(question: string) {
        const trimmed = question.trim();

        if (!trimmed) return;

        const best = matchChunks(trimmed, chunks)[0];
        const reply = best
            ? `${best.chunk.title}\n\n${best.chunk.text}`
            : FALLBACK;

        setMessages((current) => [
            ...current,
            newMessage("user", trimmed),
            newMessage("tutor", reply),
        ]);
    }

    return { messages, ask };
}
