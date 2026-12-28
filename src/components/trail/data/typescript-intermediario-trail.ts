// Trilha do curso de TypeScript intermediário, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const TYPESCRIPT_INTERMEDIARIO_TRAIL: Trail = {
    courseId: "typescript-intermediario",
    units: [
        unit(
            "interfaces",
            "Interfaces e tipos",
            "Dê nome ao formato dos seus objetos.",
            [
                "Declarando interfaces",
                "Opcionais e somente leitura",
                "Alias e extensão de tipos",
            ],
            "Desafio: Modele objetos com precisão",
        ),
        unit(
            "unioes",
            "Uniões e refinamento",
            "Aceite mais de um tipo com segurança.",
            ["Tipos união", "Tipos literais", "Refinando tipos"],
            "Desafio: Trate cada possibilidade",
        ),
        unit(
            "assinaturas",
            "Funções flexíveis",
            "Parâmetros opcionais, restantes e callbacks.",
            [
                "Opcionais e valores padrão",
                "Parâmetros rest e spread",
                "Tipos de função e callbacks",
            ],
            "Desafio: Domine as assinaturas",
        ),
        unit(
            "listas",
            "Métodos de array",
            "Transforme, busque e resuma listas.",
            ["map e filter", "find, some e every", "reduce"],
            "Desafio: Processe listas de dados",
        ),
        unit(
            "classes",
            "Classes",
            "Crie objetos com estado e comportamento.",
            [
                "Classes e construtor",
                "public, private e protected",
                "Herança e implements",
            ],
            "Desafio: Construa suas classes",
        ),
        unit(
            "assincrono",
            "Código assíncrono",
            "Promises, async, await e erros.",
            ["Promises", "async e await", "Tratando erros"],
            "Desafio: Espere resultados com segurança",
        ),
    ],
};
