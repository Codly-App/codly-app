// Uma seção da política, com título, parágrafos e lista.
import type { PolicyTopic } from "@/components/privacy/types";

interface PolicySectionProps {
    readonly topic: PolicyTopic;
}

export function PolicySection({ topic }: PolicySectionProps) {
    return (
        <section
            id={topic.id}
            className="flex flex-col gap-2 rounded-2xl bg-surface p-4"
        >
            <h2 className="font-bold text-title">{topic.title}</h2>
            {topic.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed">
                    {paragraph}
                </p>
            ))}
            {topic.items && (
                <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
                    {topic.items.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            )}
        </section>
    );
}
