// Trilha do curso de PostgreSQL do zero, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const POSTGRES_BASIC_TRAIL: Trail = {
    courseId: "postgres-basico",
    units: [
        unit(
            "inicio",
            "Conhecendo o PostgreSQL",
            "O banco, o psql e a primeira tabela.",
            [
                "O que é o PostgreSQL",
                "psql e comandos básicos",
                "Sua primeira tabela",
            ],
            "Desafio: primeiros passos",
        ),
        unit(
            "tipos",
            "Tipos de dados",
            "Escolha o tipo certo para cada coluna.",
            ["Números", "Textos e booleanos", "Datas e horas"],
            "Desafio: modele a tabela",
        ),
        unit(
            "dados",
            "Gravando dados",
            "Inclua, altere e apague linhas.",
            ["INSERT", "UPDATE", "DELETE"],
            "Desafio: mantenha o cadastro",
        ),
        unit(
            "consultas",
            "Consultando",
            "Peça e filtre os dados.",
            ["SELECT e colunas", "WHERE, AND e OR", "LIKE, ILIKE e IN"],
            "Desafio: encontre o registro",
        ),
        unit(
            "ordem",
            "Ordenando e limitando",
            "Organize e recorte o resultado.",
            ["ORDER BY", "LIMIT e OFFSET", "DISTINCT"],
            "Desafio: top 10",
        ),
        unit(
            "regras",
            "Regras das tabelas",
            "Deixe o banco proteger os dados.",
            [
                "Chave primária e IDENTITY",
                "NOT NULL, UNIQUE e DEFAULT",
                "Chave estrangeira",
            ],
            "Desafio: banco à prova de erros",
        ),
    ],
};
