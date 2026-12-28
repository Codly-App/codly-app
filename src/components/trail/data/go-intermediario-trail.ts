// Trilha do curso de Go intermediário, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const GO_INTERMEDIARIO_TRAIL: Trail = {
    courseId: "go-intermediario",
    units: [
        unit(
            "slices",
            "Arrays e slices",
            "Trabalhe com sequências de valores.",
            ["Arrays", "Slices e append", "Fatias e memória"],
            "Desafio: Manipule listas sem surpresas.",
        ),
        unit(
            "mapas",
            "Maps e textos",
            "Associe chaves a valores e explore strings.",
            ["Maps", "Consultando e percorrendo", "Strings e runes"],
            "Desafio: Conte, busque e transforme textos.",
        ),
        unit(
            "ponteiros",
            "Ponteiros",
            "Entenda endereços e altere valores originais.",
            ["Endereço e valor", "Ponteiros em funções", "nil e new"],
            "Desafio: Altere dados através de ponteiros.",
        ),
        unit(
            "structs",
            "Structs e métodos",
            "Modele seus próprios tipos.",
            ["Structs", "Métodos", "Composição"],
            "Desafio: Crie tipos com dados e comportamento.",
        ),
        unit(
            "interfaces",
            "Interfaces",
            "Escreva código que aceita vários tipos.",
            ["Definindo interfaces", "Usando na prática", "any e type switch"],
            "Desafio: Troque implementações sem mudar o código.",
        ),
        unit(
            "erros",
            "Erros e defer",
            "Trate falhas do jeito Go.",
            [
                "Retornando erros",
                "Embrulhando e inspecionando",
                "defer, panic e recover",
            ],
            "Desafio: Trate falhas sem derrubar o programa.",
        ),
    ],
};
