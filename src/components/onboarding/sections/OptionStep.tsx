// Passo do primeiro acesso com uma lista de opções para escolher uma.
import { OptionCard } from "@/components/onboarding/components/OptionCard";
import type { OnboardingOption } from "@/components/onboarding/data/options";

interface OptionStepProps<T extends string | number> {
    readonly title: string;
    readonly options: OnboardingOption<T>[];
    readonly value: T;
    readonly onChange: (value: T) => void;
}

export function OptionStep<T extends string | number>({
    title,
    options,
    value,
    onChange,
}: OptionStepProps<T>) {
    return (
        <section className="flex flex-col gap-4">
            <h2 className="text-xl font-bold text-title">{title}</h2>
            {options.map((option) => (
                <OptionCard
                    key={option.value}
                    label={option.label}
                    description={option.description}
                    selected={option.value === value}
                    onSelect={() => onChange(option.value)}
                />
            ))}
        </section>
    );
}
