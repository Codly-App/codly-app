// Trilha do curso de PostgreSQL intermediário, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const POSTGRES_INTERMEDIATE_TRAIL: Trail = {
    courseId: "postgres-intermediario",
    units: [
        unit(
            "juncoes",
            "Juntando tabelas",
            "Combine dados com JOIN.",
            [
                "INNER JOIN",
                "LEFT, RIGHT e FULL JOIN",
                "Self join e várias tabelas",
            ],
            "Desafio: relatório completo",
        ),
        unit(
            "agregacao",
            "Resumindo dados",
            "Conte, some e agrupe.",
            ["Funções de agregação", "GROUP BY", "HAVING e FILTER"],
            "Desafio: painel de números",
        ),
        unit(
            "subconsultas",
            "Subconsultas",
            "Uma consulta dentro da outra.",
            ["No WHERE", "EXISTS e NOT EXISTS", "No FROM e no SELECT"],
            "Desafio: perguntas difíceis",
        ),
        unit(
            "cte",
            "CTEs com WITH",
            "Divida consultas grandes em passos.",
            ["WITH", "Várias CTEs", "CTE recursiva"],
            "Desafio: passo a passo",
        ),
        unit(
            "funcoes",
            "Funções úteis",
            "Textos, datas e valores vazios.",
            ["Funções de texto", "Funções de data", "CASE, COALESCE e NULLIF"],
            "Desafio: arrume os dados",
        ),
        unit(
            "modelagem",
            "Modelagem",
            "Evolua o banco com organização.",
            ["ALTER TABLE", "Views", "Normalização e N:N"],
            "Desafio: desenhe o banco",
        ),
    ],
};
