// Bloco da página de apresentação que lista as vantagens do app.
import { FEATURES } from "@/components/landing/data/features";

export function LandingFeatures() {
    return (
        <section
            id="como-funciona"
            className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-12"
        >
            <h2 className="text-center text-2xl font-bold text-title">
                Aprender fica leve e divertido
            </h2>
            <ul className="flex flex-col gap-4 md:grid md:grid-cols-2">
                {FEATURES.map(({ icon: Icon, title, description }) => (
                    <li
                        key={title}
                        className="flex gap-4 rounded-3xl bg-surface p-5"
                    >
                        <span
                            aria-hidden
                            className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-2xl text-on-primary"
                        >
                            <Icon />
                        </span>
                        <div>
                            <h3 className="font-semibold text-title">
                                {title}
                            </h3>
                            <p className="text-sm text-foreground/70">
                                {description}
                            </p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}
