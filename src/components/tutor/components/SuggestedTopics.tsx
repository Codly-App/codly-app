// Botões de atalho com os assuntos já estudados no curso.
interface SuggestedTopicsProps {
    readonly topics: string[];
    readonly onPick: (topic: string) => void;
}

export function SuggestedTopics({ topics, onPick }: SuggestedTopicsProps) {
    if (topics.length === 0) return null;

    return (
        <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
                <button
                    key={topic}
                    type="button"
                    onClick={() => onPick(topic)}
                    className="cursor-pointer rounded-full bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition active:scale-95"
                >
                    {topic}
                </button>
            ))}
        </div>
    );
}
