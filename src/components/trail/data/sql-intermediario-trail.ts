// Trilha do curso de SQL intermediário, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const SQL_INTERMEDIARIO_TRAIL: Trail = {
    courseId: "sql-intermediario",
    units: [
        unit(
            "filtros",
            "Filtros precisos",
            "Faixas, valores vazios e padrões.",
            ["BETWEEN", "Valores NULL", "Padrões e parênteses"],
            "Desafio: Filtre exatamente o que precisa.",
        ),
        unit(
            "calculos",
            "Contas na consulta",
            "Calcule, arredonde e ordene resultados.",
            [
                "Colunas calculadas",
                "Divisão e ROUND",
                "Ordenar por várias colunas",
            ],
            "Desafio: Monte um relatório com contas.",
        ),
        unit(
            "escrita",
            "Inserir e alterar",
            "Grave, atualize e apague linhas com segurança.",
            ["INSERT", "UPDATE", "DELETE"],
            "Desafio: Modifique os dados sem estragos.",
        ),
        unit(
            "tabelas",
            "Criar e mudar tabelas",
            "Defina a estrutura do seu banco.",
            [
                "CREATE TABLE na prática",
                "ALTER TABLE",
                "Copiar e remover tabelas",
            ],
            "Desafio: Desenhe e ajuste uma estrutura.",
        ),
        unit(
            "relatorios",
            "Relatórios",
            "Resuma dados de várias tabelas.",
            [
                "Contar sem repetir",
                "Agrupar por várias colunas",
                "JOIN com HAVING",
            ],
            "Desafio: Responda perguntas de negócio.",
        ),
        unit(
            "reuso",
            "Views e CTEs",
            "Dê nome a consultas e reutilize.",
            ["Views", "WITH", "CROSS JOIN"],
            "Desafio: Organize consultas longas.",
        ),
    ],
};
