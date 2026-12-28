// Trilha do curso de PostgreSQL avançado, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const POSTGRES_ADVANCED_TRAIL: Trail = {
    courseId: "postgres-avancado",
    units: [
        unit(
            "janelas",
            "Funções de janela",
            "Calcule sem perder as linhas.",
            ["OVER e PARTITION BY", "Rankings", "LAG, LEAD e acumulados"],
            "Desafio: análise de vendas",
        ),
        unit(
            "indices",
            "Índices e desempenho",
            "Descubra por que está lento.",
            [
                "B-tree e índices compostos",
                "GIN, parciais e expressões",
                "EXPLAIN ANALYZE",
            ],
            "Desafio: acelere a consulta",
        ),
        unit(
            "transacoes",
            "Transações",
            "Garanta que tudo ou nada aconteça.",
            [
                "COMMIT, ROLLBACK e SAVEPOINT",
                "Níveis de isolamento",
                "Bloqueios e deadlocks",
            ],
            "Desafio: transferência segura",
        ),
        unit(
            "jsonb",
            "JSONB",
            "Dados flexíveis dentro do banco.",
            ["Lendo JSONB", "Filtrando e atualizando", "Índices em JSONB"],
            "Desafio: catálogo flexível",
        ),
        unit(
            "plpgsql",
            "Funções e triggers",
            "Programe dentro do banco.",
            ["Funções SQL e PL/pgSQL", "Variáveis, IF e laços", "Triggers"],
            "Desafio: automatize",
        ),
        unit(
            "seguranca",
            "Segurança",
            "Controle quem vê e faz o quê.",
            ["Roles e GRANT", "Row Level Security", "SQL injection"],
            "Desafio: proteja o banco",
        ),
    ],
};
