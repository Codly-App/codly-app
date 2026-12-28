// Trilha do curso de TypeScript do zero, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const TYPESCRIPT_BASICO_TRAIL: Trail = {
    courseId: "typescript-basico",
    units: [
        unit(
            "primeiros",
            "Primeiros passos",
            "Mostre mensagens, guarde valores e conheça os tipos.",
            [
                "Sua primeira mensagem",
                "Variáveis: let e const",
                "Os tipos básicos",
            ],
            "Desafio: Junte mensagens, variáveis e tipos",
        ),
        unit(
            "operacoes",
            "Operações",
            "Faça contas, monte textos e compare valores.",
            [
                "Contas com números",
                "Trabalhando com textos",
                "Comparações e lógica",
            ],
            "Desafio: Calcule, monte frases e compare",
        ),
        unit(
            "decisoes",
            "Decisões",
            "Faça o programa escolher o que fazer.",
            ["if e else", "else if e operador ternário", "switch"],
            "Desafio: Escolha o caminho certo",
        ),
        unit(
            "repeticoes",
            "Repetições",
            "Repita tarefas sem copiar código.",
            ["O laço for", "O laço while", "break e continue"],
            "Desafio: Controle as repetições",
        ),
        unit(
            "funcoes",
            "Funções",
            "Organize o código em blocos reutilizáveis.",
            ["Criando funções", "Retornando valores", "Arrow functions"],
            "Desafio: Crie e combine funções",
        ),
        unit(
            "colecoes",
            "Listas e objetos",
            "Guarde vários valores juntos.",
            [
                "Criando arrays",
                "Percorrendo e alterando listas",
                "Primeiros objetos",
            ],
            "Desafio: Trabalhe com listas e objetos",
        ),
    ],
};
