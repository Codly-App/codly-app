// Cartão de um tema de curso: agrupa os níveis (do zero, intermediário e avançado).
"use client";

import { useState } from "react";
import { FiChevronDown, FiChevronUp, FiLock } from "react-icons/fi";
import { AddCourseButton } from "@/components/courses/components/AddCourseButton";
import type { CourseFamily } from "@/components/courses/data/course-family";
import { levelLabel } from "@/components/courses/data/course-family";
import { LOCK_MESSAGES } from "@/components/courses/data/lock-messages";
import { CourseIcon } from "@/components/ui/display/CourseIcon";

interface CourseFamilyCardProps {
    readonly family: CourseFamily;
}

export function CourseFamilyCard({ family }: CourseFamilyCardProps) {
    const [open, setOpen] = useState(false);

    return (
        <li className="flex flex-col gap-3 rounded-2xl bg-surface p-4">
            <button
                type="button"
                onClick={() => setOpen((current) => !current)}
                className="flex cursor-pointer items-center gap-3 text-left"
            >
                <CourseIcon iconKey={family.iconKey} />
                <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold text-title">
                        {family.title}
                    </h3>
                    <span className="text-xs text-foreground/70">
                        {family.levels.length} níveis
                    </span>
                </div>
                {open ? (
                    <FiChevronUp aria-hidden />
                ) : (
                    <FiChevronDown aria-hidden />
                )}
            </button>

            {open && (
                <ul className="flex flex-col gap-2 border-t border-selection pt-3">
                    {family.levels.map((course) => (
                        <li
                            key={course.id}
                            className="flex items-center justify-between gap-3"
                        >
                            <span className="flex flex-col">
                                <span className="text-sm font-medium text-title">
                                    {levelLabel(course.id)}
                                </span>
                                {course.version && (
                                    <span className="text-xs text-foreground/70">
                                        {course.version}
                                    </span>
                                )}
                            </span>
                            {course.lockReason ? (
                                <span className="flex items-center gap-1 text-right text-xs text-foreground/70">
                                    <FiLock aria-hidden className="shrink-0" />
                                    {LOCK_MESSAGES[course.lockReason]}
                                </span>
                            ) : (
                                <AddCourseButton courseId={course.id} />
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </li>
    );
}
