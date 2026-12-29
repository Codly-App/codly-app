// Atalhos para praticar: desafio do dia, playground, revisão, projetos e o Tutor.
import Link from "next/link";
import {
    FiCode,
    FiMessageCircle,
    FiRefreshCw,
    FiTool,
    FiZap,
} from "react-icons/fi";

const LINKS = [
    { href: "/daily", label: "Desafio do dia", icon: FiZap },
    { href: "/playground", label: "Playground", icon: FiCode },
    { href: "/review", label: "Revisar", icon: FiRefreshCw },
    { href: "/projects", label: "Projetos", icon: FiTool },
    { href: "/tutor", label: "Tutor", icon: FiMessageCircle },
];

export function PracticeSection() {
    return (
        <section className="flex flex-col gap-3">
            <h2 className="font-bold text-title">Praticar</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
                {LINKS.map(({ href, label, icon: Icon }) => (
                    <Link
                        key={href}
                        href={href}
                        className="flex flex-col items-center gap-2 rounded-2xl bg-surface p-4 text-center text-xs font-semibold text-title transition active:scale-95"
                    >
                        <Icon aria-hidden className="text-2xl text-primary" />
                        {label}
                    </Link>
                ))}
            </div>
        </section>
    );
}
