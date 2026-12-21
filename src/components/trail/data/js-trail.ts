// Trilha do curso de JavaScript do zero, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const JS_TRAIL: Trail = {
    courseId: "js-basico",
    units: [
        unit(
            "inicio",
            "Primeiros passos",
            "Conheça o JavaScript e rode seu primeiro código.",
            [
                "O que é JavaScript",
                "Console e comentários",
                "Seu primeiro programa",
            ],
            "Desafio: olá, mundo",
        ),
        unit(
            "variaveis",
            "Variáveis e tipos",
            "Guarde valores e conheça os tipos de dados.",
            ["let e const", "Números e textos", "Booleanos e null"],
            "Desafio: guarde os dados",
        ),
        unit(
            "decisoes",
            "Operadores e decisões",
            "Faça contas, compare valores e escolha caminhos.",
            ["Operadores", "Comparações", "if, else e switch"],
            "Desafio: decida o caminho",
        ),
        unit(
            "lacos",
            "Repetições",
            "Repita tarefas com for e while.",
            ["O laço for", "O laço while", "break e continue"],
            "Desafio: contagem",
        ),
        unit(
            "funcoes",
            "Funções",
            "Reaproveite código com funções.",
            ["Criando funções", "Parâmetros e retorno", "Arrow functions"],
            "Desafio: calculadora",
        ),
        unit(
            "colecoes",
            "Arrays e objetos",
            "Organize vários valores juntos.",
            ["Arrays", "Métodos de array", "Objetos"],
            "Desafio: lista de alunos",
        ),
    ],
};
