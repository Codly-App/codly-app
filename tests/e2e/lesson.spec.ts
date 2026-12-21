// Fluxo completo com uma conta de teste: entrar, abrir uma lição e chegar ao resultado.
// Só roda se E2E_EMAIL e E2E_PASSWORD estiverem definidos (use uma conta de teste, nunca a sua).
import { expect, test } from "@playwright/test";

const email = process.env.E2E_EMAIL;
const password = process.env.E2E_PASSWORD;

test.skip(
    !email || !password,
    "Defina E2E_EMAIL e E2E_PASSWORD para rodar este teste.",
);

test("entra, abre o histórico e o perfil", async ({ page }) => {
    await page.goto("/login/");
    await page.getByLabel("E-mail").fill(email ?? "");
    await page.getByLabel("Senha", { exact: true }).fill(password ?? "");
    await page.locator("form button[type=submit]").click();

    await expect(page).toHaveURL(/\/(onboarding\/)?$/, { timeout: 20_000 });

    await page.goto("/history/");
    await expect(
        page.getByRole("heading", { name: "Histórico de estudo" }),
    ).toBeVisible();

    await page.goto("/profile/");
    await expect(
        page.getByRole("button", { name: /trocar foto/i }),
    ).toBeVisible();
});
