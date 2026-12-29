// Agrupa os cursos do mesmo tema (mesmo ícone), já que cada tema tem até
// três níveis: do zero, intermediário e avançado.
import type { Course } from "@/components/courses/types";

const LEVEL_SUFFIXES = [
    " de programação",
    " do zero",
    " intermediário",
    " intermediária",
    " avançado",
    " avançada",
];

const LEVEL_RANK: Record<string, number> = {
    "Do zero": 0,
    Intermediário: 1,
    Avançado: 2,
};

export interface CourseFamily {
    key: string;
    title: string;
    iconKey: string;
    levels: Course[];
}

function familyTitle(title: string) {
    const lower = title.toLowerCase();
    const suffix = LEVEL_SUFFIXES.find((item) => lower.endsWith(item));

    return suffix ? title.slice(0, title.length - suffix.length).trim() : title;
}

export function levelLabel(courseId: string) {
    if (courseId.endsWith("-avancado")) return "Avançado";
    if (courseId.endsWith("-intermediario")) return "Intermediário";

    return "Do zero";
}

export function groupByFamily(courses: Course[]): CourseFamily[] {
    const groups = new Map<string, CourseFamily>();

    for (const course of courses) {
        const existing = groups.get(course.iconKey);

        if (existing) {
            existing.levels.push(course);
            continue;
        }

        groups.set(course.iconKey, {
            key: course.iconKey,
            title: familyTitle(course.title),
            iconKey: course.iconKey,
            levels: [course],
        });
    }

    for (const group of groups.values()) {
        group.levels.sort(
            (a, b) =>
                LEVEL_RANK[levelLabel(a.id)] - LEVEL_RANK[levelLabel(b.id)],
        );
    }

    return [...groups.values()];
}
