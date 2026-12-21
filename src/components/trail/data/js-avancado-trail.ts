// Trilha do curso JavaScript avançado: 7 unidades, cada uma com 3 lições e 1 desafio.
import { unit } from "@/components/trail/data/build-unit";
import type { Trail } from "@/components/trail/types";

export const JS_ADVANCED_TRAIL: Trail = {
    courseId: "js-avancado",
    units: [
        unit(
            "arraysavancado",
            "Arrays avançados",
            "Transforme, filtre e some listas com métodos poderosos.",
            ["map e filter", "reduce, find e findIndex", "some, every e sort"],
            "Desafio: carrinho de compras",
        ),
        unit(
            "objetos",
            "Objetos modernos",
            "Desestruture, copie e leia objetos com segurança.",
            [
                "Desestruturação",
                "Spread e rest",
                "Object.keys, entries, ?. e ??",
            ],
            "Desafio: perfil do usuário",
        ),
        unit(
            "closures",
            "Escopo e closures",
            "Entenda onde as variáveis vivem e como funções lembram valores.",
            [
                "Escopo de função e de bloco",
                "Closures",
                "Callbacks e ordem superior",
            ],
            "Desafio: contador privado",
        ),
        unit(
            "promises",
            "Promises",
            "Lide com tarefas que demoram sem travar o programa.",
            [
                "Código assíncrono e setTimeout",
                "Callbacks e criando Promises",
                "then, catch, finally e all",
            ],
            "Desafio: a ordem da execução",
        ),
        unit(
            "asyncawait",
            "async/await",
            "Escreva código assíncrono com cara de código normal.",
            [
                "async e await",
                "try/catch, fetch e JSON",
                "Promise.all com await",
            ],
            "Desafio: carregar o painel",
        ),
        unit(
            "classes",
            "Classes e módulos",
            "Crie moldes de objetos, herde e organize o código em arquivos.",
            [
                "class e constructor",
                "extends e super",
                "Getters, static e módulos",
            ],
            "Desafio: contas e poupança",
        ),
        unit(
            "erros",
            "Erros e boas práticas",
            "Trate erros, valide dados e escreva código limpo.",
            [
                "try, catch e finally",
                "throw e tipos de erro",
                "Validação e código limpo",
            ],
            "Desafio: mini projeto da loja",
        ),
    ],
};
