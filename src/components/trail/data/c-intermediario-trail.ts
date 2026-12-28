// Trilha do curso de C intermediário, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const C_INTERMEDIARIO_TRAIL: Trail = {
    courseId: "c-intermediario",
    units: [
        unit(
            "funcoes",
            "Funções",
            "Divida o programa em partes.",
            ["Criando funções", "Protótipos e escopo", "Recursão"],
            "Desafio: Construa e siga funções",
        ),
        unit(
            "ponteiros",
            "Ponteiros",
            "Trabalhe com endereços.",
            [
                "Endereço e ponteiro",
                "Ponteiros em funções",
                "Ponteiros e vetores",
            ],
            "Desafio: Domine os endereços",
        ),
        unit(
            "textos",
            "Textos",
            "Manipule strings.",
            ["Strings em C", "Funções de string.h", "Lendo textos"],
            "Desafio: Domine as strings",
        ),
        unit(
            "structs",
            "Structs",
            "Agrupe dados relacionados.",
            ["Criando uma struct", "Structs e ponteiros", "Vetores de structs"],
            "Desafio: Modele dados",
        ),
        unit(
            "memoria",
            "Memória dinâmica",
            "Peça memória durante a execução.",
            ["malloc e free", "calloc e realloc", "Cuidados com a memória"],
            "Desafio: Gerencie a memória",
        ),
        unit(
            "arquivos",
            "Arquivos",
            "Grave e leia dados em disco.",
            ["Abrindo arquivos", "Escrevendo e lendo", "Arquivos binários"],
            "Desafio: Persista seus dados",
        ),
    ],
};
