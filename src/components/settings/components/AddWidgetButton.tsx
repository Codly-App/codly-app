// Botão que coloca o widget na tela inicial do Android. Só aparece no app Android.
"use client";

import { useState } from "react";
import { FiGrid } from "react-icons/fi";
import { hasHomeWidget, pinHomeWidget } from "@/lib/home-widget";

const MANUAL =
    "Segure um espaço vazio da tela inicial, toque em Widgets e escolha Codly.";

export function AddWidgetButton() {
    const [message, setMessage] = useState("");

    if (!hasHomeWidget()) return null;

    async function add() {
        const requested = await pinHomeWidget();

        setMessage(
            requested ? "Depois, toque na engrenagem para escolher." : MANUAL,
        );
    }

    return (
        <div className="flex flex-col gap-1 p-4">
            <button
                type="button"
                onClick={add}
                className="flex items-center gap-3 font-medium text-title"
            >
                <FiGrid aria-hidden className="text-xl text-primary" />
                Adicionar widget à tela inicial
            </button>
            {message && (
                <output className="block text-xs text-foreground/70">
                    {message}
                </output>
            )}
        </div>
    );
}
