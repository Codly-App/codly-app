// Primeira parte da política: quem somos, o que coletamos e para quê.
import { CONTROLLER } from "@/components/privacy/data/contact";
import type { PolicyTopic } from "@/components/privacy/types";

export const COLLECTED_TOPICS: PolicyTopic[] = [
    {
        id: "quem-somos",
        title: "Quem somos",
        paragraphs: [
            `O Codly é uma plataforma de ensino de programação, disponível no site e como aplicativo. O responsável pelos seus dados (controlador) é ${CONTROLLER}.`,
            "Esta política explica o que coletamos, por que, com quem compartilhamos e como você controla tudo isso, de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018).",
        ],
    },
    {
        id: "dados",
        title: "Dados que coletamos",
        paragraphs: ["Coletamos só o que o Codly precisa para funcionar:"],
        items: [
            "Cadastro: nome, e-mail, se o e-mail foi confirmado e, se você usar o Google ou enviar uma, sua foto.",
            "Estudo: cursos, lições concluídas, XP, sequência, histórico, exercícios que você errou, etapas de projetos, conquistas e certificados.",
            "Social: amizades, pedidos, duplas, missões, posição no ranking e quando você usou o app pela última vez.",
            "Preferências: tema, meta diária, privacidade, notificações e as respostas das primeiras telas.",
            "Aparelho: identificador para enviar notificações, se você ativá-las.",
            "Técnicos: endereço IP e registros de acesso, usados para segurança, e relatórios de erro.",
        ],
    },
    {
        id: "nao-coletamos",
        title: "O que não fazemos",
        paragraphs: [
            "Não pedimos CPF, endereço, telefone, localização, contatos nem dados de pagamento. Não temos anúncios, não vendemos seus dados e não usamos ferramentas de rastreamento publicitário.",
            "Sua senha é tratada pelo serviço de login (Supabase). O Codly não a vê nem a guarda.",
        ],
    },
    {
        id: "uso",
        title: "Para que usamos",
        paragraphs: ["Cada uso tem uma base legal da LGPD:"],
        items: [
            "Criar sua conta, guardar seu progresso e emitir certificados: execução do serviço que você pediu.",
            "Proteger contra abuso, corrigir erros e melhorar o app: legítimo interesse.",
            "Enviar notificações e lembretes: seu consentimento, que você pode retirar a qualquer momento.",
        ],
    },
];
