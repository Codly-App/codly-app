// Aba dos erros: refaz os exercícios que a pessoa errou e tira da lista os que acertar.
"use client";

import { FiCheckCircle } from "react-icons/fi";
import { useReviewQueue } from "@/components/review/hooks/useReviewQueue";
import { ReviewPlayer } from "@/components/review/sections/ReviewPlayer";
import { ReviewStatus } from "@/components/review/sections/ReviewStatus";
import { resolveMistake } from "@/hooks/useMistakes";

export function MistakeReview() {
    const { items, loading, failed } = useReviewQueue();

    return (
        <ReviewStatus
            loading={loading}
            failed={failed}
            empty={items.length === 0}
            icon={<FiCheckCircle />}
            emptyText="Quando você errar um exercício numa lição, ele aparece aqui."
        >
            <ReviewPlayer
                items={items}
                footnote="O que errou continua na lista."
                onChecked={(item, correct) => {
                    if (!correct) return;

                    resolveMistake(item.courseId, item.lessonId, item.index);
                }}
            />
        </ReviewStatus>
    );
}
