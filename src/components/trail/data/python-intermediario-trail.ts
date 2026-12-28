// Trilha do curso de Python intermediário, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const PYTHON_INTERMEDIARIO_TRAIL: Trail = {
    courseId: "python-intermediario",
    units: [
        unit(
            "compreensoes",
            "Compreensões",
            "Crie listas, dicionários e conjuntos em uma linha.",
            [
                "List comprehension",
                "Filtrando com if",
                "Dicionários e conjuntos",
            ],
            "Desafio: Filtre e transforme dados.",
        ),
        unit(
            "textos",
            "Textos",
            "Corte, limpe e monte textos.",
            ["Fatias", "Métodos de texto", "split e join"],
            "Desafio: Processe textos.",
        ),
        unit(
            "estruturas",
            "Estruturas de dados",
            "Conjuntos, dicionários e ordenação.",
            ["Conjuntos", "Dicionários a fundo", "Ordenando com key"],
            "Desafio: Organize informações.",
        ),
        unit(
            "iteracao",
            "Iteração e argumentos",
            "enumerate, zip, *args e funções sobre coleções.",
            ["enumerate e zip", "*args e **kwargs", "map, filter, any e all"],
            "Desafio: Combine ferramentas de iteração.",
        ),
        unit(
            "erros",
            "Tratamento de erros",
            "try, except e exceções próprias.",
            ["try e except", "else e finally", "raise e exceções próprias"],
            "Desafio: Proteja o programa contra falhas.",
        ),
        unit(
            "classes",
            "Classes e objetos",
            "Modele coisas com atributos e métodos.",
            ["Classes e objetos", "Métodos", "Herança"],
            "Desafio: Crie seus próprios tipos.",
        ),
    ],
};
