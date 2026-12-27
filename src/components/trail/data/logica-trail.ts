// Trilha do curso Lógica de programação: 6 unidades, cada uma com 3 lições e 1 desafio.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const LOGIC_TRAIL: Trail = {
    courseId: "logica-programacao",
    units: [
        unit(
            "algoritmos",
            "Pensando em passos",
            "Entenda o que é um algoritmo e como dar instruções claras.",
            [
                "O que é um algoritmo",
                "Passos em ordem",
                "Entrada, processamento e saída",
            ],
            "Desafio: monte o passo a passo",
        ),
        unit(
            "variaveis",
            "Variáveis e contas",
            "Guarde informações e faça contas com elas.",
            ["Variáveis", "Tipos de dados", "Contas e operadores"],
            "Desafio: a conta da lanchonete",
        ),
        unit(
            "decisoes",
            "Decisões",
            "Faça o programa escolher um caminho.",
            ["Se e senão", "Comparações", "E, ou, não"],
            "Desafio: quem pode entrar",
        ),
        unit(
            "lacos",
            "Repetições",
            "Repita passos sem escrever tudo de novo.",
            [
                "Repetir um número de vezes",
                "Repetir enquanto",
                "Contadores e acumuladores",
            ],
            "Desafio: somando tudo",
        ),
        unit(
            "vetores",
            "Listas",
            "Guarde vários valores e percorra um por um.",
            [
                "Listas de valores",
                "Percorrer uma lista",
                "Buscar e encontrar o maior",
            ],
            "Desafio: a turma",
        ),
        unit(
            "funcoes",
            "Funções",
            "Divida problemas grandes em partes pequenas.",
            [
                "O que é uma função",
                "Parâmetros e retorno",
                "Dividir um problema",
            ],
            "Desafio: caixa de ferramentas",
        ),
    ],
};
