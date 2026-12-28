// Trilha do curso de Java avançado, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const JAVA_AVANCADO_TRAIL: Trail = {
    courseId: "java-avancado",
    units: [
        unit(
            "lambdas",
            "Lambdas",
            "Funções como valores",
            [
                "Expressões lambda",
                "Interfaces funcionais",
                "Referências e Comparator",
            ],
            "Desafio: Comportamento como valor",
        ),
        unit(
            "streams",
            "Streams",
            "Processe coleções em etapas",
            ["filter e map", "Operações terminais", "Collectors"],
            "Desafio: Fluxo de dados",
        ),
        unit(
            "moderno",
            "Java moderno",
            "Optional, switch e tipos selados",
            ["Optional", "var e switch com seta", "Sealed e padrões"],
            "Desafio: Código atual",
        ),
        unit(
            "concorrencia",
            "Concorrência",
            "Várias tarefas ao mesmo tempo",
            ["Threads", "Condições de corrida", "Executor e Future"],
            "Desafio: Tudo ao mesmo tempo",
        ),
        unit(
            "memoria",
            "Memória e JVM",
            "Pilha, heap e coleta de lixo",
            ["Pilha e heap", "Referências e cópias", "Coletor de lixo"],
            "Desafio: Por dentro da JVM",
        ),
        unit(
            "projeto",
            "Projeto e qualidade",
            "SOLID, padrões e testes",
            ["Princípios SOLID", "Padrões de projeto", "Testes com JUnit"],
            "Desafio: Código que dura",
        ),
    ],
};
