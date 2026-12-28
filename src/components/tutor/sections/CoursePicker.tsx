// Lista dos cursos em andamento, para escolher sobre qual conversar.
import { FiBookOpen } from "react-icons/fi";
import type { Course } from "@/components/courses/types";
import { CourseButton } from "@/components/tutor/components/CourseButton";
import { EmptyState } from "@/components/ui/display/EmptyState";

interface CoursePickerProps {
    readonly courses: Course[];
    readonly onSelect: (courseId: string) => void;
}

export function CoursePicker({ courses, onSelect }: CoursePickerProps) {
    const enrolled = courses.filter((course) => course.enrolled);

    if (enrolled.length === 0) {
        return (
            <EmptyState
                icon={<FiBookOpen />}
                title="Nenhum curso em andamento"
                description="Adicione um curso para conversar com o Tutor Codly sobre ele."
            />
        );
    }

    return (
        <div className="flex flex-col gap-3">
            <p className="text-sm text-foreground/70">
                Sobre qual curso você quer tirar dúvidas?
            </p>
            {enrolled.map((course) => (
                <CourseButton
                    key={course.id}
                    course={course}
                    onClick={() => onSelect(course.id)}
                />
            ))}
        </div>
    );
}
