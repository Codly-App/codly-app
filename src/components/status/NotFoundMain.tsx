// Tela para quando o endereço não existe. Explica o que houve e leva de volta ao início.
import Link from "next/link";
import { FiCompass } from "react-icons/fi";
import { EmptyState } from "@/components/ui/display/EmptyState";

export function NotFoundMain() {
    return (
        <main className="mx-auto flex min-h-dvh w-full max-w-sm items-center px-6">
            <div className="w-full">
                <EmptyState
                    icon={<FiCompass />}
                    title="Página não encontrada"
                    description="O endereço que você abriu não existe ou foi movido."
                >
                    <Link
                        href="/"
                        className="w-full rounded-2xl bg-primary py-3 font-semibold text-on-primary transition active:scale-95"
                    >
                        Ir para o início
                    </Link>
                </EmptyState>
            </div>
        </main>
    );
}
