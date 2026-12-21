// Trilha do curso Python do zero: 6 unidades, cada uma com 3 lições e 1 desafio.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const PYTHON_TRAIL: Trail = {
    courseId: "python-basico",
    units: [
        unit(
            "inicio",
            "Primeiros passos",
            "Mostre mensagens, escreva comentários e conheça os tipos de valores.",
            ["print e texto", "Comentários", "Tipos de valores"],
            "Desafio: seu primeiro programa",
        ),
        unit(
            "variaveis",
            "Variáveis e contas",
            "Guarde valores, leia o que a pessoa digita e faça contas.",
            ["Variáveis", "input e f-strings", "Operadores"],
            "Desafio: mini calculadora",
        ),
        unit(
            "decisoes",
            "Tomando decisões",
            "Faça o programa escolher o que fazer com if, elif e else.",
            ["if e else", "Comparações e elif", "and, or e not"],
            "Desafio: boletim da escola",
        ),
        unit(
            "lacos",
            "Repetições",
            "Repita tarefas com for, range e while.",
            ["for e range", "while", "break e continue"],
            "Desafio: contagens e somas",
        ),
        unit(
            "funcoes",
            "Funções",
            "Organize o código em blocos reutilizáveis.",
            ["Criando funções", "Parâmetros e return", "Escopo e valor padrão"],
            "Desafio: caixa de ferramentas",
        ),
        unit(
            "colecoes",
            "Listas e dicionários",
            "Guarde vários valores juntos em listas, tuplas e dicionários.",
            ["Listas", "Métodos de listas", "Tuplas e dicionários"],
            "Desafio: agenda de notas",
        ),
    ],
};
