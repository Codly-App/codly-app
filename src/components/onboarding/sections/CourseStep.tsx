// Passo do primeiro acesso em que a pessoa escolhe o curso para começar.
// Mostra só os cursos que ela já pode iniciar.
import type { Course } from "@/components/courses/types";
import { OptionCard } from "@/components/onboarding/components/OptionCard";

interface CourseStepProps {
    readonly courses: Course[];
    readonly value: string | null;
    readonly onChange: (courseId: string) => void;
}

export function CourseStep({ courses, value, onChange }: CourseStepProps) {
    const available = courses.filter(
        (course) => course.enrolled || !course.lockReason,
    );

    return (
        <section className="flex flex-col gap-4">
            <h2 className="text-xl font-bold text-title">
                Por qual curso você quer começar?
            </h2>
            {available.map((course) => (
                <OptionCard
                    key={course.id}
                    label={course.title}
                    description={course.description}
                    selected={course.id === value}
                    onSelect={() => onChange(course.id)}
                />
            ))}
        </section>
    );
}
