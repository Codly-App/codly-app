// Trilha do curso de C do zero, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const C_BASICO_TRAIL: Trail = {
    courseId: "c-basico",
    units: [
        unit(
            "primeiros",
            "Primeiros passos",
            "Seu primeiro programa em C.",
            ["O primeiro programa", "Mostrando texto", "Comentários"],
            "Desafio: Monte e corrija seus primeiros programas",
        ),
        unit(
            "variaveis",
            "Variáveis e tipos",
            "Guarde e leia valores.",
            ["Variáveis inteiras", "Decimais e caracteres", "Lendo dados"],
            "Desafio: Guarde, leia e mostre valores",
        ),
        unit(
            "operadores",
            "Operadores",
            "Faça contas e comparações.",
            ["Contas", "Comparar e combinar", "Atualizando variáveis"],
            "Desafio: Calcule e compare",
        ),
        unit(
            "decisoes",
            "Decisões",
            "Escolha o que executar.",
            ["if e else", "Vários caminhos", "switch"],
            "Desafio: Tome decisões corretas",
        ),
        unit(
            "repeticao",
            "Repetições",
            "Execute um bloco várias vezes.",
            ["while", "for", "do while, break e continue"],
            "Desafio: Domine os laços",
        ),
        unit(
            "vetores",
            "Vetores e matrizes",
            "Guarde vários valores juntos.",
            ["Criando vetores", "Percorrendo vetores", "Matrizes"],
            "Desafio: Trabalhe com coleções de valores",
        ),
    ],
};
