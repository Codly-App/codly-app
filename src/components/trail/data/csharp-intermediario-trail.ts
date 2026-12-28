// Trilha do curso de C# intermediário, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const CSHARP_INTERMEDIARIO_TRAIL: Trail = {
    courseId: "csharp-intermediario",
    units: [
        unit(
            "classes",
            "Classes e objetos",
            "Modele dados e comportamentos juntos.",
            ["Primeira classe", "Construtores", "Propriedades"],
            "Desafio: Crie classes que protegem e organizam seus dados.",
        ),
        unit(
            "heranca",
            "Herança e interfaces",
            "Reaproveite e padronize comportamentos.",
            ["Herança", "Polimorfismo", "Interfaces e abstratas"],
            "Desafio: Combine herança, sobrescrita e contratos.",
        ),
        unit(
            "colecoes",
            "Coleções",
            "Listas e dicionários que crescem quando preciso.",
            ["List<T>", "Dictionary", "Conjuntos, filas e pilhas"],
            "Desafio: Escolha a coleção certa para cada tarefa.",
        ),
        unit(
            "textos",
            "Textos e conversões",
            "Manipule, monte e converta textos.",
            ["Métodos de string", "StringBuilder", "Formatar e converter"],
            "Desafio: Limpe, divida e converta dados em texto.",
        ),
        unit(
            "excecoes",
            "Exceções",
            "Trate erros sem derrubar o programa.",
            ["try, catch e finally", "Lançando exceções", "using e recursos"],
            "Desafio: Capture, lance e limpe com segurança.",
        ),
        unit(
            "linq",
            "Lambdas e LINQ",
            "Filtre e transforme dados em poucas linhas.",
            ["Lambdas", "Where e Select", "Ordenar e resumir"],
            "Desafio: Escreva consultas LINQ sobre listas.",
        ),
    ],
};
