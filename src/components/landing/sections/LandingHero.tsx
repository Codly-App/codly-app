// Topo da página de apresentação, com a logo, o título e os botões.
import Image from "next/image";
import Link from "next/link";

export function LandingHero() {
    return (
        <header className="flex flex-col items-center gap-6 px-4 pt-16 pb-12 text-center md:pt-24">
            <Image
                src="/icons/logo.svg"
                alt="Logo da Codly"
                width={96}
                height={96}
                priority
            />
            <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight text-title md:text-5xl">
                Aprenda programação. Pratique. Evolua.
            </h1>
            <p className="max-w-xl text-lg text-foreground/70">
                A Codly transforma o aprendizado de programação em lições
                curtas, desafios e XP, para quem está começando do zero.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                    href="/login"
                    className="rounded-2xl bg-primary px-8 py-3 font-semibold text-on-primary transition active:scale-95"
                >
                    Começar agora
                </Link>
                <a
                    href="#como-funciona"
                    className="rounded-2xl bg-surface px-8 py-3 font-semibold text-title"
                >
                    Como funciona
                </a>
            </div>
        </header>
    );
}
