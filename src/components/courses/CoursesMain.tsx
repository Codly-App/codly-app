// Tela de cursos: junta a lista dos meus cursos e a busca para explorar novos cursos.
"use client";

import { useState } from "react";
import { ExploreCoursesSection } from "@/components/courses/sections/ExploreCoursesSection";
import { MyCoursesSection } from "@/components/courses/sections/MyCoursesSection";
import type { CoursesTab } from "@/components/courses/types";
import {
    SegmentedControl,
    type SegmentedOption,
} from "@/components/ui/buttons/SegmentedControl";
import { AppShell } from "@/components/ui/navigation/AppShell";
import { useCourses } from "@/hooks/useCourses";

export function CoursesMain() {
    const { data, isLoading, isError } = useCourses();
    const [tab, setTab] = useState<CoursesTab>("mine");
    const courses = data ?? [];

    const enrolledCount = courses.filter((course) => course.enrolled).length;
    const options: SegmentedOption<CoursesTab>[] = [
        { value: "mine", label: `Meus cursos (${enrolledCount})` },
        { value: "explore", label: "Explorar" },
    ];

    return (
        <AppShell>
            <h1 className="text-2xl font-bold text-title">Cursos</h1>
            <SegmentedControl
                label="Seção de cursos"
                options={options}
                value={tab}
                onChange={setTab}
            />
            {isLoading && (
                <output className="block text-sm text-foreground/70">
                    Carregando seus cursos...
                </output>
            )}
            {isError && (
                <p role="alert" className="text-sm text-danger">
                    Não foi possível atualizar seus cursos.
                </p>
            )}
            {tab === "mine" ? (
                <MyCoursesSection
                    courses={courses}
                    onExplore={() => setTab("explore")}
                />
            ) : (
                <ExploreCoursesSection courses={courses} />
            )}
        </AppShell>
    );
}
