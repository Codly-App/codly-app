// Botão flutuante para abrir o Tutor Codly já no curso da lição atual.
import Link from "next/link";
import { FiMessageCircle } from "react-icons/fi";

interface TutorLauncherButtonProps {
    readonly courseId: string;
}

export function TutorLauncherButton({ courseId }: TutorLauncherButtonProps) {
    return (
        <Link
            href={`/tutor?course=${courseId}`}
            aria-label="Abrir o Tutor Codly"
            className="fixed right-4 bottom-20 z-20 flex size-14 items-center justify-center rounded-full bg-primary text-2xl text-on-primary shadow-lg shadow-primary/20 transition active:scale-95 md:bottom-6"
        >
            <FiMessageCircle aria-hidden />
        </Link>
    );
}
