// Trilha do curso de Go avançado, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const GO_AVANCADO_TRAIL: Trail = {
    courseId: "go-avancado",
    units: [
        unit(
            "goroutines",
            "Goroutines",
            "Execute tarefas de forma concorrente.",
            [
                "Iniciando goroutines",
                "Esperando com WaitGroup",
                "Laços e closures",
            ],
            "Desafio: Coordene tarefas concorrentes.",
        ),
        unit(
            "canais",
            "Canais",
            "Comunique goroutines com segurança.",
            ["Enviando e recebendo", "Buffer e close", "select"],
            "Desafio: Monte fluxos entre goroutines.",
        ),
        unit(
            "sincronizacao",
            "Sincronização",
            "Proteja dados compartilhados.",
            ["Mutex", "RWMutex e Once", "Atômicos e errgroup"],
            "Desafio: Elimine corridas de dados.",
        ),
        unit(
            "contexto",
            "Contexto",
            "Cancele operações e defina prazos.",
            [
                "context e cancelamento",
                "Prazos e timeouts",
                "Contexto em serviços",
            ],
            "Desafio: Encerre o trabalho na hora certa.",
        ),
        unit(
            "genericos",
            "Genéricos",
            "Escreva código reutilizável com tipos.",
            ["Parâmetros de tipo", "Restrições", "Tipos genéricos"],
            "Desafio: Crie funções e tipos genéricos.",
        ),
        unit(
            "testes",
            "Testes e desempenho",
            "Verifique e meça seu código.",
            ["Primeiros testes", "Testes em tabela", "Benchmarks e profiling"],
            "Desafio: Teste, meça e melhore o código.",
        ),
    ],
};
