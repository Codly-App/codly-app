// Segunda parte da política: o que outras pessoas veem e quais empresas nos ajudam.
import type { PolicyTopic } from "@/components/privacy/types";

export const SHARING_TOPICS: PolicyTopic[] = [
    {
        id: "visivel",
        title: "O que outras pessoas veem",
        paragraphs: [
            "Outros usuários podem encontrar você pelo nome ou pelo código e ver nome e foto. No ranking aparecem também XP e nível. Amigos podem ver seu progresso, se você está online, o curso atual e a sequência.",
            "Em Segurança e privacidade você esconde o status online, o curso atual e a sequência, sai do ranking e deixa de receber pedidos de amizade.",
            "Quem resolve o desafio do dia aparece no ranking daquele dia, com nome, foto e número de tentativas, a não ser que tenha saído do ranking.",
            "O certificado tem um link público: quem tiver o link ou o QR code vê seu nome, o curso, a carga horária e a data. Ele só existe se você emitir.",
        ],
    },
    {
        id: "fornecedores",
        title: "Empresas que processam dados",
        paragraphs: [
            "Usamos serviços de terceiros para o Codly funcionar. Eles podem guardar dados fora do Brasil e seguem as próprias políticas de segurança:",
        ],
        items: [
            "Google Firebase: login, banco de dados e notificações.",
            "Supabase: cadastro e armazenamento das fotos de perfil.",
            "Vercel: hospedagem do site e do servidor.",
            "Sentry: relatórios de erro, quando ativado, sem nome nem e-mail.",
            "jsDelivr: entrega o Python que roda no seu aparelho e recebe seu endereço IP nesse download.",
        ],
    },
    {
        id: "outros",
        title: "Outros compartilhamentos",
        paragraphs: [
            "Fora disso, só compartilhamos dados se a lei ou uma ordem judicial exigir.",
            "O código que você escreve nos exercícios e no Playground roda no seu próprio aparelho.",
        ],
    },
    {
        id: "aparelho",
        title: "O que fica no seu aparelho",
        paragraphs: [
            "Para funcionar sem internet, o app guarda no aparelho o login, suas preferências, uma cópia do seu progresso, lições concluídas aguardando envio e o código do Playground. No Android, o widget guarda sua sequência, XP, nível, meta e curso atual, que ficam visíveis na tela inicial do aparelho. Não usamos cookies de publicidade. Ao sair da conta, a cópia dos seus dados é apagada.",
        ],
    },
];
