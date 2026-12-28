// Trilha do curso de React do zero, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const REACT_BASICO_TRAIL: Trail = {
    courseId: "react-basico",
    units: [
        unit(
            "primeirospassos",
            "Primeiros passos",
            "Conheça o React e a sintaxe JSX.",
            ["O que é React", "Conhecendo o JSX", "Expressões no JSX"],
            "Desafio: monte sua primeira tela",
        ),
        unit(
            "componentes",
            "Componentes",
            "Crie, organize e combine componentes.",
            [
                "Criando componentes",
                "Exportar e importar",
                "Compondo componentes",
            ],
            "Desafio: monte uma página com componentes",
        ),
        unit(
            "props",
            "Props",
            "Passe informações de um componente para outro.",
            ["Passando props", "Desestruturação e padrões", "A prop children"],
            "Desafio: monte cartões configuráveis",
        ),
        unit(
            "eventos",
            "Eventos",
            "Responda a cliques, digitação e envios.",
            ["Clicando", "Funções com argumentos", "Digitação e formulários"],
            "Desafio: monte controles que reagem",
        ),
        unit(
            "estado",
            "Estado",
            "Faça o componente lembrar de valores.",
            ["O hook useState", "Atualizando o estado", "Vários estados"],
            "Desafio: monte um contador completo",
        ),
        unit(
            "listas",
            "Telas dinâmicas",
            "Mostre conteúdo condicional e listas.",
            ["Renderização condicional", "Listas com map", "A prop key"],
            "Desafio: monte uma lista de tarefas visual",
        ),
    ],
};
