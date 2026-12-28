// Trilha do curso de Go do zero, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const GO_BASICO_TRAIL: Trail = {
    courseId: "go-basico",
    units: [
        unit(
            "primeirospassos",
            "Primeiros passos",
            "Seu primeiro programa em Go.",
            [
                "O que é um programa",
                "Mostrando textos",
                "Comentários e erros comuns",
            ],
            "Desafio: Monte e corrija seus primeiros programas.",
        ),
        unit(
            "variaveis",
            "Variáveis e tipos",
            "Guarde informações e escolha o tipo certo.",
            [
                "Declarando variáveis",
                "Tipos básicos",
                "Constantes e conversões",
            ],
            "Desafio: Declare, mude e converta valores.",
        ),
        unit(
            "operadores",
            "Operadores e texto",
            "Faça contas, compare valores e monte textos.",
            ["Contas", "Comparações e lógica", "Textos e formatação"],
            "Desafio: Resolva contas e monte mensagens.",
        ),
        unit(
            "condicoes",
            "Decisões",
            "Faça o programa escolher caminhos.",
            ["if e else", "Várias condições", "switch"],
            "Desafio: Decida o que mostrar em cada situação.",
        ),
        unit(
            "repeticao",
            "Repetições",
            "Repita tarefas com o for.",
            [
                "O for com contador",
                "for como enquanto",
                "break, continue e range",
            ],
            "Desafio: Conte, some e controle laços.",
        ),
        unit(
            "funcoes",
            "Funções",
            "Organize o código em blocos reutilizáveis.",
            [
                "Criando funções",
                "Parâmetros e retorno",
                "Vários retornos e escopo",
            ],
            "Desafio: Crie funções e use seus resultados.",
        ),
    ],
};
