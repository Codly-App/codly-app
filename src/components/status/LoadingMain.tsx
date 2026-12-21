// Tela de carregamento entre páginas. Só aparece depois de um quarto de segundo,
// para não piscar quando a página abre rápido.
"use client";

import { motion } from "framer-motion";

export function LoadingMain() {
    return (
        <motion.output
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.3 }}
            className="flex min-h-dvh items-center justify-center bg-background"
        >
            <span
                aria-hidden
                className="size-10 animate-spin rounded-full border-4 border-primary/20 border-t-primary motion-reduce:animate-none"
            />
            <span className="sr-only">Carregando...</span>
        </motion.output>
    );
}
