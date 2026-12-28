// Desafio "não sou um robô" (Cloudflare Turnstile) antes de entrar ou criar conta.
// Só aparece quando a chave pública está configurada; sem ela, o login segue sem o desafio.
"use client";

import Script from "next/script";
import { useEffect, useId, useRef } from "react";

declare global {
    interface Window {
        turnstile?: {
            render: (
                container: HTMLElement,
                options: { sitekey: string; callback: (token: string) => void },
            ) => string;
            remove: (widgetId: string) => void;
        };
    }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

interface CaptchaProps {
    readonly onToken: (token: string) => void;
}

export function Captcha({ onToken }: CaptchaProps) {
    const id = useId();
    const container = useRef<HTMLDivElement>(null);
    const widgetId = useRef<string>(undefined);

    useEffect(() => {
        function render() {
            if (!container.current || !window.turnstile || widgetId.current) {
                return;
            }

            widgetId.current = window.turnstile.render(container.current, {
                sitekey: SITE_KEY ?? "",
                callback: onToken,
            });
        }

        render();
        window.addEventListener("turnstile-ready", render);

        return () => {
            window.removeEventListener("turnstile-ready", render);

            if (widgetId.current) window.turnstile?.remove(widgetId.current);
        };
    }, [onToken]);

    if (!SITE_KEY) return null;

    return (
        <>
            <Script
                src="https://challenges.cloudflare.com/turnstile/v0/api.js"
                strategy="afterInteractive"
                onLoad={() =>
                    window.dispatchEvent(new Event("turnstile-ready"))
                }
            />
            <div ref={container} id={id} className="flex justify-center" />
        </>
    );
}
