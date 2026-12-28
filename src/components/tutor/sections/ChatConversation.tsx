// Conversa com o Tutor Codly sobre o curso escolhido.
"use client";

import { ChatBubble } from "@/components/tutor/components/ChatBubble";
import { ChatInput } from "@/components/tutor/components/ChatInput";
import { SuggestedTopics } from "@/components/tutor/components/SuggestedTopics";
import { useTutorChat } from "@/components/tutor/hooks/useTutorChat";
import type { TutorChunk } from "@/components/tutor/types";

interface ChatConversationProps {
    readonly courseName: string;
    readonly chunks: TutorChunk[];
}

export function ChatConversation({
    courseName,
    chunks,
}: ChatConversationProps) {
    const { messages, ask } = useTutorChat(chunks, courseName);
    const topics = [...new Set(chunks.map((chunk) => chunk.title))].slice(0, 6);

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-3">
                {messages.map((message) => (
                    <ChatBubble key={message.id} message={message} />
                ))}
            </div>
            <SuggestedTopics topics={topics} onPick={ask} />
            <ChatInput onSend={ask} />
        </div>
    );
}
