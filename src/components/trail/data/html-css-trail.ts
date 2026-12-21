// Trilha do curso HTML e CSS do zero: 6 unidades, cada uma com 3 lições e 1 desafio.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const HTML_CSS_TRAIL: Trail = {
    courseId: "html-css",
    units: [
        unit(
            "estrutura",
            "Estrutura do HTML",
            "Aprenda as tags, a estrutura da página, links e imagens.",
            [
                "Tags, títulos e parágrafos",
                "Estrutura de um documento",
                "Links e imagens",
            ],
            "Desafio: monte sua primeira página",
        ),
        unit(
            "semantica",
            "Listas, formulários e semântica",
            "Organize conteúdo com listas, tabelas, formulários e tags semânticas.",
            ["Listas e tabelas", "Formulários básicos", "Tags semânticas"],
            "Desafio: página de cadastro",
        ),
        unit(
            "seletores",
            "Seletores e estilos",
            "Dê cor e estilo ao texto usando seletores de CSS.",
            [
                "Seletores, classes e ids",
                "Cores, texto e fontes",
                "Cascata e especificidade",
            ],
            "Desafio: estilize o botão",
        ),
        unit(
            "caixa",
            "Modelo de caixa",
            "Entenda margin, padding, border, tamanho e display.",
            [
                "Content, padding, border e margin",
                "Atalhos e box-sizing",
                "Display e centralização",
            ],
            "Desafio: o cartão perfeito",
        ),
        unit(
            "flexbox",
            "Flexbox",
            "Alinhe e distribua elementos em linhas e colunas.",
            [
                "Container, itens e direção",
                "justify-content e align-items",
                "gap, wrap e flex: 1",
            ],
            "Desafio: barra de menu",
        ),
        unit(
            "responsivo",
            "Layout responsivo",
            "Faça a página funcionar bem em celular e computador.",
            [
                "Media queries e mobile first",
                "Unidades: %, rem e vw",
                "Grid básico",
            ],
            "Desafio: página mobile first",
        ),
    ],
};
