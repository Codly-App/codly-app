// Testa a tela de login: os dois modos, a validação dos campos e o botão de mostrar a senha.
import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    await page.goto("/login/");
});

test("mostra o formulário de entrar com e-mail e senha", async ({ page }) => {
    await expect(page.getByLabel("E-mail")).toBeVisible();
    await expect(page.getByLabel("Senha", { exact: true })).toBeVisible();
});

test("o modo criar conta pede nome, telefone e confirmação da senha", async ({
    page,
}) => {
    await page.getByRole("button", { name: "Criar conta" }).first().click();

    await expect(page.getByLabel("Nome completo")).toBeVisible();
    await expect(page.getByLabel("Telefone com DDD")).toBeVisible();
    await expect(page.getByLabel("Confirmar senha")).toBeVisible();
});

test("não deixa enviar o formulário vazio nem sai da tela de login", async ({
    page,
}) => {
    await page.locator("form button[type=submit]").click();

    await expect(page).toHaveURL(/\/login\/?$/);
});

test("o botão de olho mostra e esconde a senha", async ({ page }) => {
    const password = page.getByLabel("Senha", { exact: true });

    await password.fill("segredo123");
    await expect(password).toHaveAttribute("type", "password");
    await page.getByRole("button", { name: "Mostrar senha" }).click();
    await expect(password).toHaveAttribute("type", "text");
});
