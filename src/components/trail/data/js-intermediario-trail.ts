// Trilha do curso de JavaScript intermediário, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const JS_INTERMEDIARIO_TRAIL: Trail = {
    courseId: "js-intermediario",
    units: [
        unit(
            "textos",
            "Textos",
            "Examine, corte e transforme strings.",
            [
                "Tamanho e posição",
                "Cortar e limpar",
                "Separar, juntar e trocar",
            ],
            "Desafio: Trate textos vindos do usuário.",
        ),
        unit(
            "tipos",
            "Tipos e conversões",
            "Converta valores e decida em poucas linhas.",
            [
                "Converter tipos",
                "Verdadeiro e falso",
                "Ternário e valor padrão",
            ],
            "Desafio: Valide entradas sem surpresas.",
        ),
        unit(
            "listas",
            "Listas na prática",
            "Procure, recorte e percorra arrays.",
            ["Procurar itens", "Copiar e remover", "for...of e forEach"],
            "Desafio: Organize uma lista de tarefas.",
        ),
        unit(
            "numeros",
            "Números e Math",
            "Arredonde, compare e formate valores.",
            ["Arredondar", "Máximo e mínimo", "Formatar valores"],
            "Desafio: Calcule um carrinho de compras.",
        ),
        unit(
            "conjuntos",
            "Set, Map e contagem",
            "Guarde itens únicos e pares chave e valor.",
            ["Set", "Map", "Contar com objetos"],
            "Desafio: Conte e agrupe informações.",
        ),
        unit(
            "json",
            "JSON e datas",
            "Troque dados como texto e trabalhe com datas.",
            ["JSON.stringify", "JSON.parse", "Datas"],
            "Desafio: Processe dados recebidos.",
        ),
    ],
};
