// Aba da revisão do dia: traz de volta assuntos antigos antes de a pessoa esquecer.
"use client";

import { useRef } from "react";
import { FiCalendar } from "react-icons/fi";
import type { ReviewItem } from "@/components/review/hooks/useReviewQueue";
import {
    saveReview,
    useSpacedQueue,
} from "@/components/review/hooks/useSpacedQueue";
import { ReviewPlayer } from "@/components/review/sections/ReviewPlayer";
import { ReviewStatus } from "@/components/review/sections/ReviewStatus";

export function SpacedReview() {
    const { items, loading, failed } = useSpacedQueue();
    const missed = useRef(new Set<string>());

    function record(item: ReviewItem, correct: boolean, last: boolean) {
        const key = `${item.courseId}_${item.lessonId}`;

        if (!correct) missed.current.add(key);
        if (last) saveReview(item, !missed.current.has(key));
    }

    return (
        <ReviewStatus
            loading={loading}
            failed={failed}
            empty={items.length === 0}
            icon={<FiCalendar />}
            emptyText="Nada para rever hoje. Conclua lições e volte amanhã."
        >
            <ReviewPlayer
                items={items}
                footnote="O que errou volta amanhã."
                onChecked={record}
            />
        </ReviewStatus>
    );
}
