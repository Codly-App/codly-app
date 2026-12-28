// Tela de lição: acha a lição pelo endereço e mostra o player ou um aviso de indisponível.
"use client";

import { useSearchParams } from "next/navigation";
import { LessonUnavailable } from "@/components/lessons/components/LessonUnavailable";
import { LessonPlayer } from "@/components/lessons/sections/LessonPlayer";
import { withProgress } from "@/components/trail/data/trail-progress";
import { TRAILS } from "@/components/trail/data/trails";
import { TutorLauncherButton } from "@/components/tutor/components/TutorLauncherButton";
import { SubPageLayout } from "@/components/ui/navigation/SubPageLayout";
import { useCourses } from "@/hooks/useCourses";
import { useLessonContent } from "@/hooks/useLessonContent";

export function LessonsMain() {
    const params = useSearchParams();
    const courseId = params.get("course") ?? "";
    const lessonId = params.get("lesson") ?? "";
    const { data: courses, isLoading } = useCourses();

    const course = courses?.find((item) => item.id === courseId);
    const trail = TRAILS[courseId];
    const trailHref = `/trail?course=${courseId}`;

    const lesson =
        course && trail
            ? withProgress(trail.units, course.lessonsDone)
                  .flatMap((unit) => unit.lessons)
                  .find((item) => item.id === lessonId)
            : undefined;

    const { data: content, isLoading: contentLoading } = useLessonContent(
        courseId,
        lessonId,
        Boolean(course?.enrolled && lesson && lesson.status !== "locked"),
    );

    if (isLoading || contentLoading) {
        return (
            <SubPageLayout title="Lição" backHref="/courses">
                <output className="block text-sm text-foreground/70">
                    Carregando a lição...
                </output>
            </SubPageLayout>
        );
    }

    if (!course || !lesson || !content) {
        return (
            <LessonUnavailable
                title="Lição não encontrada"
                description="Esta lição ainda não está disponível."
                href="/courses"
                linkLabel="Ver meus cursos"
            />
        );
    }

    if (!course.enrolled) {
        return (
            <LessonUnavailable
                title="Adicione o curso primeiro"
                description="Para fazer as lições, adicione este curso à sua lista."
                href="/courses"
                linkLabel="Ir para os cursos"
            />
        );
    }

    if (lesson.status === "locked") {
        return (
            <LessonUnavailable
                title="Lição bloqueada"
                description="Conclua a lição anterior para liberar esta."
                href={trailHref}
                linkLabel="Voltar à trilha"
            />
        );
    }

    return (
        <SubPageLayout title={lesson.title} backHref={trailHref}>
            <LessonPlayer
                key={lesson.id}
                courseId={courseId}
                lesson={lesson}
                content={content}
                backHref={trailHref}
            />
            <TutorLauncherButton courseId={courseId} />
        </SubPageLayout>
    );
}
