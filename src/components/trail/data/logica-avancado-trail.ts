// Trilha do curso de Lógica avançada, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const LOGICA_AVANCADO_TRAIL: Trail = {
    courseId: "logica-avancado",
    units: [
        unit(
            "recursao",
            "Recursão",
            "Funções que chamam a si mesmas.",
            ["Caso base", "Pensando recursivamente", "Recursão em listas"],
            "Desafio: Torre de chamadas",
        ),
        unit(
            "complexidade",
            "Complexidade",
            "Compare o custo de algoritmos.",
            ["Contando operações", "Notação O", "Melhorando algoritmos"],
            "Desafio: Corrida de algoritmos",
        ),
        unit(
            "mapas",
            "Mapas e conjuntos",
            "Contagens e consultas rápidas.",
            ["Conjuntos", "Mapas", "Contagem e agrupamento"],
            "Desafio: Inventário",
        ),
        unit(
            "dividir",
            "Dividir e conquistar",
            "Quebre o problema em metades.",
            ["Ideia de dividir", "Merge sort", "Quicksort"],
            "Desafio: Metade por metade",
        ),
        unit(
            "dinamica",
            "Programação dinâmica",
            "Guarde resultados e não repita contas.",
            ["Memorização", "Tabelas de baixo para cima", "Escolhas ótimas"],
            "Desafio: Degraus e moedas",
        ),
        unit(
            "grafos",
            "Árvores e grafos",
            "Explore conexões entre elementos.",
            ["Árvores", "Grafos", "Busca em largura e em profundidade"],
            "Desafio: Explorador de mapas",
        ),
    ],
};
