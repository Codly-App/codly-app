// Trilha do curso de Lógica intermediária, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const LOGICA_INTERMEDIARIO_TRAIL: Trail = {
    courseId: "logica-intermediario",
    units: [
        unit(
            "textos",
            "Textos",
            "Leia, percorra e transforme textos.",
            ["Letras e posições", "Percorrendo textos", "Transformando textos"],
            "Desafio: Detetive de palavras",
        ),
        unit(
            "matrizes",
            "Matrizes",
            "Tabelas com linhas e colunas.",
            ["Linhas e colunas", "Percorrendo matrizes", "Somas e buscas"],
            "Desafio: Tabuleiro",
        ),
        unit(
            "objetos",
            "Registros",
            "Agrupe dados com nome em objetos.",
            ["Criando registros", "Alterando registros", "Listas de registros"],
            "Desafio: Cadastro da turma",
        ),
        unit(
            "busca",
            "Busca",
            "Encontre valores de forma eficiente.",
            ["Busca linear", "Busca binária", "Busca em registros"],
            "Desafio: Caça ao número",
        ),
        unit(
            "ordenacao",
            "Ordenação",
            "Coloque listas em ordem.",
            ["Usando sort", "Método da bolha", "Ordenação por seleção"],
            "Desafio: Pódio",
        ),
        unit(
            "pilhasfilas",
            "Pilhas e filas",
            "Controle a ordem de entrada e saída.",
            ["Pilhas", "Filas", "Usando pilhas e filas"],
            "Desafio: Atendimento organizado",
        ),
    ],
};
