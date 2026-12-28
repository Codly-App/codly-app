// Tela do Tutor Codly: escolhe o curso e conversa sobre o que já foi estudado,
// respondendo por palavra-chave, sem nenhuma IA.
"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ChatConversation } from "@/components/tutor/sections/ChatConversation";
import { CoursePicker } from "@/components/tutor/sections/CoursePicker";
import { TutorHeader } from "@/components/tutor/sections/TutorHeader";
import { AppShell } from "@/components/ui/navigation/AppShell";
import { useCourses } from "@/hooks/useCourses";
import { useTutorKnowledge } from "@/hooks/useTutorKnowledge";
import { apiErrorMessage } from "@/lib/api-error";

export function TutorMain() {
    const params = useSearchParams();
    const [courseId, setCourseId] = useState(params.get("course"));
    const { data: courses, isLoading: coursesLoading } = useCourses();
    const knowledge = useTutorKnowledge(courseId);

    return (
        <AppShell>
            <div className="flex flex-col gap-5">
                <TutorHeader
                    courseName={knowledge.data?.courseName}
                    onChangeCourse={
                        courseId ? () => setCourseId(null) : undefined
                    }
                />

                {!courseId && !coursesLoading && (
                    <CoursePicker
                        courses={courses ?? []}
                        onSelect={setCourseId}
                    />
                )}

                {courseId && knowledge.isLoading && (
                    <output className="block text-sm text-foreground/70">
                        Carregando o material do curso...
                    </output>
                )}

                {courseId && knowledge.isError && (
                    <p className="text-sm text-danger">
                        {apiErrorMessage(
                            knowledge.error,
                            "Não foi possível carregar o tutor.",
                        )}
                    </p>
                )}

                {courseId && knowledge.data && (
                    <ChatConversation
                        courseName={knowledge.data.courseName}
                        chunks={knowledge.data.chunks}
                    />
                )}
            </div>
        </AppShell>
    );
}
