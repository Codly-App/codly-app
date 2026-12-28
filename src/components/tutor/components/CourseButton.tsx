// Botão de escolher um curso para conversar com o Tutor Codly.
import type { Course } from "@/components/courses/types";
import { CourseIcon } from "@/components/ui/display/CourseIcon";

interface CourseButtonProps {
    readonly course: Course;
    readonly onClick: () => void;
}

export function CourseButton({ course, onClick }: CourseButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            className="flex cursor-pointer items-center gap-3 rounded-2xl bg-surface p-4 text-left transition active:scale-[0.98]"
        >
            <CourseIcon iconKey={course.iconKey} />
            <span className="min-w-0 flex-1 truncate font-semibold text-title">
                {course.title}
            </span>
        </button>
    );
}
