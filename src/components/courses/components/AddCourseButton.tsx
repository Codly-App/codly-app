// Botão para adicionar um curso. A API decide se a pessoa pode.
"use client";

import { FiPlus } from "react-icons/fi";
import { useSetEnrollment } from "@/hooks/useSetEnrollment";
import { useSoundEffects } from "@/hooks/useSoundEffects";

interface AddCourseButtonProps {
    readonly courseId: string;
}

export function AddCourseButton({ courseId }: AddCourseButtonProps) {
    const { mutate, isPending } = useSetEnrollment();
    const { play } = useSoundEffects();

    return (
        <button
            type="button"
            disabled={isPending}
            onClick={() =>
                mutate(
                    { courseId, enrolled: true },
                    {
                        onSuccess: () => play("success"),
                        onError: () => play("error"),
                    },
                )
            }
            className="flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition active:scale-95 disabled:opacity-60"
        >
            <FiPlus aria-hidden />
            Adicionar
        </button>
    );
}
