import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    /* config options here */
    reactCompiler: true,
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
    allowedDevOrigins: ["192.168.1.*"],
    // Gera os arquivos estáticos em out/, que o Capacitor empacota no app de celular
    output: "export",
    trailingSlash: true,
    images: { unoptimized: true },
};

export default nextConfig;
