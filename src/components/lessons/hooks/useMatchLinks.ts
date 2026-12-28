// Guarda as ligações do exercício de ligar pares e diz se tudo está certo.
import { useState } from "react";
import type { ExerciseResult } from "@/components/lessons/types";

export function useMatchLinks(
    rights: string[],
    locked: boolean,
    onChange: (result: ExerciseResult) => void,
) {
    const [links, setLinks] = useState<Record<number, string>>({});
    const [active, setActive] = useState<number | null>(null);

    function update(next: Record<number, string>) {
        const ready = Object.keys(next).length === rights.length;
        const correct =
            ready &&
            Object.entries(next).every(([left, right]) => left === right);

        setLinks(next);
        const answer = rights.map(
            (_, left) => rights[Number(next[left])] ?? "",
        );

        onChange({ ready, correct, answer });
    }

    function unlink(left: number) {
        const { [left]: _removed, ...rest } = links;

        update(rest);
    }

    function pickLeft(index: number) {
        if (locked) return;

        if (links[index] !== undefined) unlink(index);

        setActive(
            links[index] === undefined && active === index ? null : index,
        );
    }

    function pickAnswer(id: string) {
        if (locked) return;

        const owner = Object.entries(links).find(([, right]) => right === id);

        if (owner) return unlink(Number(owner[0]));
        if (active === null) return;

        update({ ...links, [active]: id });
        setActive(null);
    }

    return { links, active, pickLeft, pickAnswer };
}
