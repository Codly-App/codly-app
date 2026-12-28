// Trilha do curso de TypeScript avançado, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const TYPESCRIPT_AVANCADO_TRAIL: Trail = {
    courseId: "typescript-avancado",
    units: [
        unit(
            "genericos",
            "Genéricos",
            "Código reutilizável sem perder os tipos.",
            [
                "Funções genéricas",
                "Restrições com extends",
                "Interfaces e classes genéricas",
            ],
            "Desafio: Generalize sem usar any",
        ),
        unit(
            "operadores",
            "Operadores de tipos",
            "Crie tipos a partir de outros.",
            ["keyof", "typeof nos tipos", "Acesso indexado"],
            "Desafio: Derive tipos sem repetir",
        ),
        unit(
            "utilitarios",
            "Tipos utilitários",
            "Ferramentas prontas para transformar tipos.",
            [
                "Partial, Required e Readonly",
                "Pick, Omit e Record",
                "Utilitários de uniões e funções",
            ],
            "Desafio: Escolha o utilitário certo",
        ),
        unit(
            "mapeados",
            "Tipos mapeados",
            "Gere propriedades a partir de uma união.",
            [
                "Percorrendo chaves",
                "Modificadores com + e -",
                "Renomeando chaves",
            ],
            "Desafio: Transforme formatos inteiros",
        ),
        unit(
            "condicionais",
            "Tipos condicionais",
            "Tipos que decidem com base em outros tipos.",
            ["extends ? :", "infer", "Distribuição sobre uniões"],
            "Desafio: Raciocine no nível dos tipos",
        ),
        unit(
            "seguranca",
            "Segurança de tipos",
            "Proteja as fronteiras do seu programa.",
            [
                "Type guards e asserções",
                "Uniões discriminadas e never",
                "unknown e satisfies",
            ],
            "Desafio: Elimine as brechas",
        ),
    ],
};
