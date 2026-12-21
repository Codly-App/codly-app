// Aplica as preferências do usuário, como tema, sons e animações, em todo o app.
"use client";

import { MotionConfig } from "framer-motion";
import { type ReactNode, useEffect } from "react";
import { usePushRegistration } from "@/hooks/usePushRegistration";
import { useReduceMotion } from "@/hooks/useReduceMotion";
import { useStudyReminder } from "@/hooks/useStudyReminder";

interface PreferencesProviderProps {
    readonly children: ReactNode;
}

export function PreferencesProvider({ children }: PreferencesProviderProps) {
    const reduceMotion = useReduceMotion();

    useStudyReminder();
    usePushRegistration();

    useEffect(() => {
        document.documentElement.classList.toggle(
            "reduce-motion",
            reduceMotion,
        );

        return () => document.documentElement.classList.remove("reduce-motion");
    }, [reduceMotion]);

    return (
        <MotionConfig reducedMotion={reduceMotion ? "always" : "user"}>
            {children}
        </MotionConfig>
    );
}
