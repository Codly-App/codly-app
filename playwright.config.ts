// Configuração dos testes de ponta a ponta: abre o app já gerado (pasta out/) num navegador de verdade,
// no tamanho de computador e de celular. Rode antes `npm run build`. Use `npm run test:e2e`.
import { defineConfig, devices } from "@playwright/test";

const channel = process.env.CI ? undefined : "msedge";

export default defineConfig({
    testDir: "tests/e2e",
    timeout: 30_000,
    retries: process.env.CI ? 1 : 0,
    reporter: "list",
    use: { baseURL: "http://localhost:4173", channel },
    webServer: {
        command: "node tests/e2e/serve.mjs",
        url: "http://localhost:4173",
        reuseExistingServer: true,
    },
    projects: [
        { name: "computador", use: { ...devices["Desktop Chrome"], channel } },
        { name: "celular", use: { ...devices["Pixel 5"], channel } },
    ],
});
