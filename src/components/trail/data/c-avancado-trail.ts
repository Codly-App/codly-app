// Trilha do curso de C avançado, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const C_AVANCADO_TRAIL: Trail = {
    courseId: "c-avancado",
    units: [
        unit(
            "preprocessador",
            "Pré-processador",
            "O que acontece antes de compilar.",
            ["Macros", "Inclusão e guardas", "Compilação condicional"],
            "Desafio: Preveja o pré-processador",
        ),
        unit(
            "bits",
            "Operações com bits",
            "Manipule cada bit.",
            ["Operadores de bits", "Deslocamentos", "Máscaras"],
            "Desafio: Domine os bits",
        ),
        unit(
            "ponteirosav",
            "Ponteiros avançados",
            "Ponteiros para ponteiros e funções.",
            ["Ponteiro para ponteiro", "Ponteiros para funções", "qsort"],
            "Desafio: Ponteiros em ação",
        ),
        unit(
            "tipos",
            "Tipos avançados",
            "enum, union e inteiros exatos.",
            ["enum", "union", "Tipos exatos e qualificadores"],
            "Desafio: Escolha o tipo certo",
        ),
        unit(
            "estruturas",
            "Estruturas de dados",
            "Listas, pilhas e filas.",
            ["Lista encadeada", "Pilha", "Fila"],
            "Desafio: Implemente estruturas",
        ),
        unit(
            "projetos",
            "Projetos robustos",
            "Módulos, erros e segurança.",
            [
                "Vários arquivos",
                "Tratando erros",
                "Segurança e comportamento indefinido",
            ],
            "Desafio: Escreva C confiável",
        ),
    ],
};
