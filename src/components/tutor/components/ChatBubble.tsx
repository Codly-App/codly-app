// Uma mensagem da conversa com o Tutor Codly.
import type { TutorMessage } from "@/components/tutor/types";

interface ChatBubbleProps {
    readonly message: TutorMessage;
}

export function ChatBubble({ message }: ChatBubbleProps) {
    const isUser = message.from === "user";

    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            <p
                className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-sm ${
                    isUser
                        ? "bg-primary text-on-primary"
                        : "bg-surface text-foreground"
                }`}
            >
                {message.text}
            </p>
        </div>
    );
}
