// Tela aberta pelo link do e-mail, para a pessoa criar uma senha nova.
import { NewPasswordForm } from "@/components/reset-password/sections/NewPasswordForm";

export function ResetPasswordMain() {
    return (
        <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-background px-6 text-foreground">
            <h1 className="text-2xl font-bold text-title">Criar nova senha</h1>
            <NewPasswordForm />
        </main>
    );
}
