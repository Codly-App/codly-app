// Ícone de um curso, escolhido pela chave que a API envia.
import type { IconType } from "react-icons";
import { FaCss3Alt, FaJava, FaJs, FaPython } from "react-icons/fa";
import { FiBookOpen, FiCpu, FiDatabase } from "react-icons/fi";
import { SiPostgresql } from "react-icons/si";

const COURSE_ICONS: Record<string, IconType> = {
    logic: FiCpu,
    sql: FiDatabase,
    javascript: FaJs,
    python: FaPython,
    java: FaJava,
    web: FaCss3Alt,
    postgresql: SiPostgresql,
};

interface CourseIconProps {
    readonly iconKey: string;
}

export function CourseIcon({ iconKey }: CourseIconProps) {
    const Icon = COURSE_ICONS[iconKey] ?? FiBookOpen;

    return (
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-2xl text-on-primary">
            <Icon aria-hidden />
        </span>
    );
}
