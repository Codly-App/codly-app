// Bloco da página de apresentação que lista os cursos para começar.
import Link from "next/link";
import { COURSES } from "@/components/landing/data/features";

export function LandingCourses() {
    return (
        <section className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-12">
            <h2 className="text-center text-2xl font-bold text-title">
                Cursos para começar
            </h2>
            <ul className="flex flex-col gap-4 md:grid md:grid-cols-2">
                {COURSES.map((course) => (
                    <li
                        key={course.title}
                        className="rounded-3xl bg-surface p-5"
                    >
                        <h3 className="text-lg font-semibold text-title">
                            {course.title}
                        </h3>
                        <p className="text-sm text-foreground/70">
                            {course.description}
                        </p>
                    </li>
                ))}
            </ul>
            <div className="flex justify-center">
                <Link
                    href="/login"
                    className="rounded-2xl bg-primary px-8 py-3 font-semibold text-on-primary transition active:scale-95"
                >
                    Criar minha conta grátis
                </Link>
            </div>
        </section>
    );
}
