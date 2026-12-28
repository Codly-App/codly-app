// Estrutura base de todas as páginas: fontes, tema e informações do app.
import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";
import "./globals.css";
import { Providers } from "@/providers/Providers";

const poppins = Poppins({
    variable: "--font-poppins",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: "Codly",
        template: "%s | Codly",
    },
    description:
        "Aprenda programação de forma prática e divertida, com lições curtas, desafios, XP e sequência diária.",
    applicationName: "Codly",
    manifest: "/manifest.webmanifest",
    icons: {
        icon: [
            { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        ],
        apple: "/icons/apple-touch-icon.png",
    },
    keywords: [
        "programação",
        "aprender a programar",
        "gamificação",
        "cursos de programação",
        "Codly",
    ],
    authors: [{ name: "Codly Tecnologia Educacional" }],
    appleWebApp: {
        capable: true,
        title: "Codly",
        statusBarStyle: "black-translucent",
    },
    formatDetection: { telephone: false },
    openGraph: {
        type: "website",
        siteName: "Codly",
        title: "Codly",
        description: "Aprenda. Pratique. Evolua.",
        locale: "pt_BR",
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    viewportFit: "cover",
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#f8f7ff" },
        { media: "(prefers-color-scheme: dark)", color: "#0f0b1a" },
    ],
};
export default function RootLayout({
    children,
}: Readonly<{ children: ReactNode }>) {
    return (
        <html
            lang="pt-BR"
            suppressHydrationWarning
            className={`${poppins.variable} h-full antialiased`}
        >
            <body className="min-h-full flex flex-col">
                <Script src="/accent.js" strategy="beforeInteractive" />
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
