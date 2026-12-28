// Trilha do curso de C# avançado, com as unidades e lições.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const CSHARP_AVANCADO_TRAIL: Trail = {
    courseId: "csharp-avancado",
    units: [
        unit(
            "generics",
            "Generics",
            "Escreva código que serve a vários tipos com segurança.",
            ["Métodos genéricos", "Classes genéricas", "Restrições"],
            "Desafio: Projete tipos e métodos genéricos com restrições.",
        ),
        unit(
            "delegados",
            "Delegates e eventos",
            "Passe comportamento adiante e avise interessados.",
            ["Delegates", "Eventos", "Closures"],
            "Desafio: Monte notificações com delegates e eventos.",
        ),
        unit(
            "tipos",
            "Records, structs e nulos",
            "Modele valores e evite referências nulas.",
            ["Records", "Structs", "Referências anuláveis"],
            "Desafio: Escolha o tipo adequado e trate nulos.",
        ),
        unit(
            "padroes",
            "Correspondência de padrões",
            "Decida pelo formato e pelo conteúdo dos dados.",
            ["Expressão switch", "Padrões de propriedade", "Padrões de lista"],
            "Desafio: Classifique dados com padrões.",
        ),
        unit(
            "iteradores",
            "Iteradores e consultas",
            "Gere sequências sob demanda e agrupe dados.",
            ["yield return", "Execução adiada", "Agrupar e juntar"],
            "Desafio: Produza e resuma sequências com eficiência.",
        ),
        unit(
            "assincrono",
            "Programação assíncrona",
            "Espere operações demoradas sem travar o programa.",
            ["async e await", "Várias tarefas", "Cancelamento"],
            "Desafio: Coordene tarefas assíncronas com segurança.",
        ),
    ],
};
