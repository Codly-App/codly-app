// Reúne os arquivos de lição por unidade e entrega o conteúdo de cada lição pelo id.
import colecoes from "@/components/lessons/data/js/colecoes.json";
import decisoes from "@/components/lessons/data/js/decisoes.json";
import funcoes from "@/components/lessons/data/js/funcoes.json";
import inicio from "@/components/lessons/data/js/inicio.json";
import lacos from "@/components/lessons/data/js/lacos.json";
import variaveis from "@/components/lessons/data/js/variaveis.json";
import logicAlgoritmos from "@/components/lessons/data/logica/algoritmos.json";
import logicDecisoes from "@/components/lessons/data/logica/decisoes.json";
import logicFuncoes from "@/components/lessons/data/logica/funcoes.json";
import logicLacos from "@/components/lessons/data/logica/lacos.json";
import logicVariaveis from "@/components/lessons/data/logica/variaveis.json";
import logicVetores from "@/components/lessons/data/logica/vetores.json";
import agregacao from "@/components/lessons/data/sql/agregacao.json";
import banco from "@/components/lessons/data/sql/banco.json";
import join from "@/components/lessons/data/sql/join.json";
import ordem from "@/components/lessons/data/sql/ordem.json";
import select from "@/components/lessons/data/sql/select.json";
import where from "@/components/lessons/data/sql/where.json";
import { lessonListSchema } from "@/components/lessons/schemas/lesson-schema";
import type { LessonContent } from "@/components/lessons/types";

function byId(units: unknown[]): Record<string, LessonContent> {
    const lessons = units.flatMap((unit) => lessonListSchema.parse(unit));

    return Object.fromEntries(lessons.map((item) => [item.id, item]));
}

export const LESSONS: Record<
    string,
    Record<string, LessonContent> | undefined
> = {
    "logica-programacao": byId([
        logicAlgoritmos,
        logicVariaveis,
        logicDecisoes,
        logicLacos,
        logicVetores,
        logicFuncoes,
    ]),
    "sql-basico": byId([banco, select, where, ordem, agregacao, join]),
    "js-basico": byId([inicio, variaveis, decisoes, lacos, funcoes, colecoes]),
};
