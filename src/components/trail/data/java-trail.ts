// Trilha do curso Java do zero: 6 unidades, cada uma com 3 lições e 1 desafio.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const JAVA_TRAIL: Trail = {
    courseId: "java-basico",
    units: [
        unit(
            "inicio",
            "Primeiros passos",
            "Conheça a classe Main, o método main e rode seu primeiro programa.",
            [
                "Classe e método main",
                "System.out.println",
                "Compilar e executar",
            ],
            "Desafio: seu primeiro programa",
        ),
        unit(
            "variaveis",
            "Variáveis e tipos",
            "Guarde números e textos e faça contas com eles.",
            ["Tipos primitivos", "String e Scanner", "Operadores e conversões"],
            "Desafio: calculadora simples",
        ),
        unit(
            "decisoes",
            "Decisões",
            "Faça o programa escolher o caminho com if, else e switch.",
            ["if e else", "switch e comparações", "Operadores lógicos"],
            "Desafio: qual caminho seguir",
        ),
        unit(
            "lacos",
            "Laços de repetição",
            "Repita tarefas com for, while e do-while.",
            ["Laço for", "while e do-while", "break e continue"],
            "Desafio: contagens e somas",
        ),
        unit(
            "metodos",
            "Métodos e coleções",
            "Organize o código em métodos e guarde vários valores.",
            [
                "Métodos, parâmetros e retorno",
                "Sobrecarga de métodos",
                "Arrays e ArrayList",
            ],
            "Desafio: notas da turma",
        ),
        unit(
            "classes",
            "Classes e objetos",
            "Crie moldes de objetos, proteja dados e use herança.",
            [
                "Classes, objetos e construtores",
                "Encapsulamento",
                "Herança básica",
            ],
            "Desafio: loja de objetos",
        ),
    ],
};
