// Trilha do curso de Python avançado, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const PYTHON_AVANCADO_TRAIL: Trail = {
    courseId: "python-avancado",
    units: [
        unit(
            "geradores",
            "Geradores",
            "Produza valores sob demanda.",
            ["yield", "Expressões geradoras", "itertools"],
            "Desafio: Monte fluxos preguiçosos.",
        ),
        unit(
            "decoradores",
            "Decoradores",
            "Funções que recebem e devolvem funções.",
            [
                "Funções como valores",
                "Decoradores",
                "Decoradores com argumentos",
            ],
            "Desafio: Adicione comportamento sem mudar o código.",
        ),
        unit(
            "modelos",
            "Modelo de dados",
            "Métodos especiais, property e dataclass.",
            ["Métodos especiais", "property", "dataclass"],
            "Desafio: Faça seus objetos parecerem nativos.",
        ),
        unit(
            "contextos",
            "Contextos e iteradores",
            "with, contextlib e o protocolo de iteração.",
            ["with", "contextlib", "Iteradores"],
            "Desafio: Controle recursos e percursos.",
        ),
        unit(
            "tipos",
            "Tipos e padrões",
            "Anotações, interfaces e match.",
            ["Anotações de tipo", "Interfaces", "match"],
            "Desafio: Escreva código claro e previsível.",
        ),
        unit(
            "eficiencia",
            "Eficiência",
            "collections, functools e custo dos algoritmos.",
            ["collections", "functools", "Custo dos algoritmos"],
            "Desafio: Escolha a ferramenta certa.",
        ),
    ],
};
