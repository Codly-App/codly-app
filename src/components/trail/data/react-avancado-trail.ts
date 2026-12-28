// Trilha do curso de React avançado, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const REACT_AVANCADO_TRAIL: Trail = {
    courseId: "react-avancado",
    units: [
        unit(
            "reducer",
            "Reducers",
            "Organize atualizações complexas com useReducer.",
            [
                "Conhecendo o useReducer",
                "Reducers puros",
                "Reducer com context",
            ],
            "Desafio: modele um carrinho com reducer",
        ),
        unit(
            "desempenho",
            "Desempenho",
            "Entenda renderizações e memorize quando valer.",
            [
                "Como o React renderiza",
                "memo, useMemo e useCallback",
                "React Compiler",
            ],
            "Desafio: otimize uma lista lenta",
        ),
        unit(
            "concorrencia",
            "Concorrência",
            "Mantenha a interface fluida com prioridades.",
            ["useTransition", "useDeferredValue", "Suspense e lazy"],
            "Desafio: crie uma busca sem travar",
        ),
        unit(
            "dados",
            "Dados e erros",
            "Leia promessas com use e trate falhas.",
            ["A API use", "Suspense para dados", "Error Boundaries"],
            "Desafio: monte uma tela resiliente",
        ),
        unit(
            "acoes",
            "Actions",
            "Trate envios, pendências e respostas otimistas.",
            ["useActionState", "useFormStatus", "useOptimistic"],
            "Desafio: crie um envio com retorno imediato",
        ),
        unit(
            "padroes",
            "Recursos avançados",
            "Portais, ids, layout e fontes externas.",
            ["Portais", "useId e useLayoutEffect", "useSyncExternalStore"],
            "Desafio: monte um modal acessível",
        ),
    ],
};
