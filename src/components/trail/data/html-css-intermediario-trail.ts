// Trilha do curso de HTML e CSS intermediário, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const HTML_CSS_INTERMEDIARIO_TRAIL: Trail = {
    courseId: "html-css-intermediario",
    units: [
        unit(
            "posicao",
            "Posicionamento",
            "Coloque elementos exatamente onde quiser",
            ["relative e absolute", "fixed e sticky", "Camadas e overflow"],
            "Desafio: Selos e cabeçalhos",
        ),
        unit(
            "grade",
            "Grid a fundo",
            "Áreas, linhas e colunas que se ajustam",
            ["Linhas e span", "Áreas nomeadas", "Grid que se adapta"],
            "Desafio: Painel completo",
        ),
        unit(
            "combinadores",
            "Seletores avançados",
            "Escolha elementos sem criar classes",
            [
                "Combinadores e atributos",
                "Pseudo-classes de posição",
                "Pseudo-elementos",
            ],
            "Desafio: Lista estilizada",
        ),
        unit(
            "variaveis",
            "Variáveis e funções",
            "CSS reutilizável e com cálculos",
            ["Variáveis CSS", "calc", "min, max e clamp"],
            "Desafio: Tema de cartões",
        ),
        unit(
            "efeitos",
            "Efeitos visuais",
            "Gradientes, sombras e movimento suave",
            [
                "Fundos e gradientes",
                "Sombras e bordas",
                "Transform e transition",
            ],
            "Desafio: Cartão animado",
        ),
        unit(
            "formularios",
            "Formulários melhores",
            "Validação, organização e estados",
            ["Validação no HTML", "Organizando campos", "Estados dos campos"],
            "Desafio: Cadastro completo",
        ),
    ],
};
