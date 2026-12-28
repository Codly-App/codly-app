// Testa as telas abertas a quem não está logado: apresentação na raiz, página não encontrada
// e o redirecionamento das telas do app para o login.
import { expect, test } from "@playwright/test";

test("a página inicial mostra a apresentação para quem não está logado", async ({
    page,
}) => {
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(
        page.getByRole("link", { name: /entrar|começar|comece/i }).first(),
    ).toBeVisible();
});

test("uma rota que não existe mostra a página não encontrada", async ({
    page,
}) => {
    const response = await page.goto("/rota-que-nao-existe/");

    expect(response?.status()).toBe(404);
    await expect(
        page.getByText(/não encontrada|não encontramos|404/i).first(),
    ).toBeVisible();
});

for (const path of ["/courses/", "/profile/", "/history/", "/ranking/"]) {
    test(`${path} manda quem não está logado para o login`, async ({
        page,
    }) => {
        await page.goto(path);

        await expect(page).toHaveURL(/\/login\/?$/);
    });
}

test("abre sem internet depois da primeira visita", async ({
    page,
    context,
}) => {
    await page.goto("/login/");
    await page.evaluate(() => navigator.serviceWorker.ready);
    await context.setOffline(true);
    await page.goto("/login/");

    await expect(page.getByRole("button", { name: /google/i })).toBeVisible();
});

test("a política de privacidade abre sem login", async ({ page }) => {
    await page.goto("/privacy/");

    await expect(
        page.getByRole("heading", { name: "Política de Privacidade" }),
    ).toBeVisible();
    await expect(page.getByText("Como excluir sua conta")).toBeVisible();
});

test("no iPhone aparece a faixa para instalar, com o passo a passo", async ({
    browser,
}) => {
    const context = await browser.newContext({
        userAgent:
            "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
        viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();

    await page.goto("/login/");
    await page.getByRole("button", { name: "Instalar" }).click();
    await expect(page.getByText("Adicionar à Tela de Início")).toBeVisible();
    await page.getByRole("button", { name: "Fechar" }).click();
    await expect(page.getByText("Tenha o Codly como app")).toBeHidden();
    await context.close();
});
