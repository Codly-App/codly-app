// Trilha do curso de Java intermediário, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const JAVA_INTERMEDIARIO_TRAIL: Trail = {
    courseId: "java-intermediario",
    units: [
        unit(
            "polimorfismo",
            "Polimorfismo",
            "Classes abstratas e interfaces",
            ["Um método, várias formas", "Classes abstratas", "Interfaces"],
            "Desafio: Contratos e formas",
        ),
        unit(
            "colecoes",
            "Coleções",
            "List, Set e Map",
            ["Listas", "Conjuntos", "Mapas"],
            "Desafio: Organizando dados",
        ),
        unit(
            "excecoes",
            "Exceções",
            "Trate erros sem quebrar o programa",
            ["try e catch", "finally e recursos", "Lançando exceções"],
            "Desafio: Sem quebrar",
        ),
        unit(
            "textos",
            "Textos",
            "String e StringBuilder",
            ["Comparando e cortando", "Strings não mudam", "StringBuilder"],
            "Desafio: Mestre das palavras",
        ),
        unit(
            "genericos",
            "Genéricos",
            "Código que vale para vários tipos",
            ["O tipo entre < >", "Classes genéricas", "Métodos e limites"],
            "Desafio: Um código, vários tipos",
        ),
        unit(
            "objetos",
            "Objetos a fundo",
            "static, equals, enum e record",
            ["static e final", "equals, hashCode e toString", "enum e record"],
            "Desafio: Objetos sob controle",
        ),
    ],
};
