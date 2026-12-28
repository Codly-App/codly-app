// Trilha do curso de React intermediário, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const REACT_INTERMEDIARIO_TRAIL: Trail = {
    courseId: "react-intermediario",
    units: [
        unit(
            "estadocomplexo",
            "Objetos e listas",
            "Atualize objetos e arrays no estado sem mutação.",
            ["Objetos no estado", "Arrays no estado", "Estrutura do estado"],
            "Desafio: gerencie uma lista no estado",
        ),
        unit(
            "formularios",
            "Formulários",
            "Controle campos, valide e envie dados.",
            [
                "Campos controlados",
                "Outros campos e validação",
                "Actions no formulário",
            ],
            "Desafio: monte um cadastro validado",
        ),
        unit(
            "efeitos",
            "Efeitos",
            "Sincronize o componente com sistemas externos.",
            ["O que é um efeito", "Dependências", "Limpeza"],
            "Desafio: sincronize e limpe efeitos",
        ),
        unit(
            "refs",
            "Refs",
            "Guarde valores e acesse elementos da página.",
            ["useRef para valores", "Refs no DOM", "Quando evitar refs"],
            "Desafio: controle foco e temporizadores",
        ),
        unit(
            "compartilhar",
            "Estado compartilhado",
            "Divida dados entre vários componentes.",
            ["Elevando o estado", "Context", "Context com estado"],
            "Desafio: compartilhe um tema",
        ),
        unit(
            "hooksproprios",
            "Hooks próprios",
            "Reaproveite lógica criando seus hooks.",
            ["Criando um hook", "Regras dos hooks", "Buscando dados"],
            "Desafio: crie hooks reutilizáveis",
        ),
    ],
};
