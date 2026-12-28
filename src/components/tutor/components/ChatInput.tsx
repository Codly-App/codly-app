// Campo para digitar a pergunta ao Tutor Codly.
"use client";

import { type FormEvent, useState } from "react";
import { FiSend } from "react-icons/fi";

interface ChatInputProps {
    readonly onSend: (text: string) => void;
}

export function ChatInput({ onSend }: ChatInputProps) {
    const [value, setValue] = useState("");

    function submit(event: FormEvent) {
        event.preventDefault();

        if (!value.trim()) return;

        onSend(value);
        setValue("");
    }

    return (
        <form onSubmit={submit} className="flex gap-2">
            <input
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Digite sua dúvida..."
                aria-label="Sua dúvida para o tutor"
                className="h-12 flex-1 rounded-xl bg-surface px-4 text-base text-foreground placeholder:text-foreground/50"
            />
            <button
                type="submit"
                aria-label="Enviar"
                className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-on-primary transition active:scale-95"
            >
                <FiSend aria-hidden />
            </button>
        </form>
    );
}
