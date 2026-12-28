// Trilha do curso de C# do zero, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const CSHARP_BASICO_TRAIL: Trail = {
    courseId: "csharp-basico",
    units: [
        unit(
            "primeiros",
            "Primeiros passos",
            "Mostre suas primeiras mensagens na tela.",
            ["Olá, mundo", "Linhas e comentários", "Lendo erros"],
            "Desafio: Monte e conserte um programa que mostra mensagens.",
        ),
        unit(
            "variaveis",
            "Variáveis e contas",
            "Guarde valores, faça cálculos e leia o teclado.",
            ["Guardando valores", "Fazendo contas", "Lendo do teclado"],
            "Desafio: Calcule e apresente dados guardados em variáveis.",
        ),
        unit(
            "decisoes",
            "Decisões",
            "Faça o programa escolher o que executar.",
            ["if e else", "Várias condições", "switch"],
            "Desafio: Tome decisões com comparações e condições combinadas.",
        ),
        unit(
            "repeticoes",
            "Repetições",
            "Execute um trecho várias vezes sem copiar código.",
            ["while", "for", "do, break e continue"],
            "Desafio: Conte, some e interrompa laços.",
        ),
        unit(
            "arrays",
            "Arrays",
            "Guarde vários valores numa só variável.",
            ["Criando arrays", "Percorrendo", "Somas e buscas"],
            "Desafio: Percorra um array para calcular e procurar.",
        ),
        unit(
            "metodos",
            "Métodos",
            "Dê nome a um trecho de código e reaproveite.",
            ["Criando métodos", "Parâmetros e retorno", "Escopo e opções"],
            "Desafio: Crie métodos que recebem valores e devolvem resultados.",
        ),
    ],
};
