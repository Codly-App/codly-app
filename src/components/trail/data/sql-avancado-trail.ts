// Trilha do curso SQL avançado: 5 unidades com 3 lições e 1 desafio cada.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const SQL_ADVANCED_TRAIL: Trail = {
    courseId: "sql-avancado",
    units: [
        unit(
            "subconsultas",
            "Subconsultas",
            "Coloque um SELECT dentro de outro para fazer perguntas mais completas.",
            [
                "Subconsulta no WHERE",
                "IN e NOT IN",
                "EXISTS e subconsulta no FROM",
            ],
            "Desafio: tabela derivada",
        ),
        unit(
            "joinsavancado",
            "Joins avançados",
            "Junte várias tabelas, ache quem ficou de fora e combine resultados.",
            [
                "Juntando três tabelas",
                "LEFT JOIN e IS NULL",
                "Auto-junção e UNION",
            ],
            "Desafio: quem ficou de fora",
        ),
        unit(
            "casewhen",
            "CASE e funções",
            "Classifique valores, trate NULL e formate textos e datas.",
            ["CASE WHEN", "COALESCE e NULLIF", "Funções de texto e data"],
            "Desafio: classifique e formate",
        ),
        unit(
            "janelas",
            "Funções de janela",
            "Calcule posições, médias e comparações sem perder as linhas.",
            [
                "Funções com OVER",
                "ROW_NUMBER e RANK",
                "PARTITION BY, LAG e LEAD",
            ],
            "Desafio: ranking por curso",
        ),
        unit(
            "indices",
            "Índices, transações e desempenho",
            "Deixe as consultas rápidas e proteja os dados com transações.",
            ["Criando índices", "Quando o índice ajuda", "Chaves e transações"],
            "Desafio: rápido e seguro",
        ),
    ],
};
