// Trilha do curso de HTML e CSS avançado, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const HTML_CSS_AVANCADO_TRAIL: Trail = {
    courseId: "html-css-avancado",
    units: [
        unit(
            "cascata",
            "Cascata e especificidade",
            "Controle quem vence no CSS",
            ["Camadas com @layer", ":is, :where e :not", "O seletor :has"],
            "Desafio: Guerra de estilos",
        ),
        unit(
            "animacoes",
            "Animações",
            "Movimento com keyframes",
            ["Keyframes", "Controlando a animação", "Fluidez e respeito"],
            "Desafio: Indicador animado",
        ),
        unit(
            "arquitetura",
            "CSS organizado",
            "Aninhamento, padrões e temas",
            ["CSS aninhado", "Nomes com BEM", "Tokens e tema escuro"],
            "Desafio: Mini design system",
        ),
        unit(
            "adaptacao",
            "Adaptação moderna",
            "Componentes que se ajustam ao espaço",
            [
                "Container queries",
                "Propriedades lógicas",
                "Imagens responsivas",
            ],
            "Desafio: Cartão flexível",
        ),
        unit(
            "acessibilidade",
            "Acessibilidade",
            "Páginas que todos conseguem usar",
            [
                "Semântica e ARIA",
                "Teclado e foco",
                "Contraste e leitores de tela",
            ],
            "Desafio: Página acessível",
        ),
        unit(
            "desempenho",
            "Layout e desempenho",
            "Recursos modernos e páginas rápidas",
            ["Subgrid", "Rolagem com scroll snap", "Carregamento rápido"],
            "Desafio: Galeria eficiente",
        ),
    ],
};
