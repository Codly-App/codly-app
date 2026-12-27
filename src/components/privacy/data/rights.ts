// Terceira parte da política: seus direitos, exclusão da conta, idade e mudanças.
import { CONTACT_EMAIL, MINIMUM_AGE } from "@/components/privacy/data/contact";
import type { PolicyTopic } from "@/components/privacy/types";

export const RIGHTS_TOPICS: PolicyTopic[] = [
    {
        id: "excluir-conta",
        title: "Como excluir sua conta",
        paragraphs: [
            "No app ou no site, abra Perfil, depois Configurações, e toque em Excluir conta. A conta, o progresso, as amizades, os certificados, a foto e o login são apagados na hora, e os links dos certificados deixam de funcionar.",
            `Se não conseguir acessar o app, escreva para ${CONTACT_EMAIL} usando o e-mail da conta, com o assunto "Excluir conta". Atendemos em até 15 dias.`,
            "Cópias de segurança e registros de acesso podem permanecer por até 6 meses, protegidos e sem uso para outro fim, e depois são apagados.",
        ],
    },
    {
        id: "direitos",
        title: "Seus direitos",
        paragraphs: [`Você pode pedir, pelo e-mail ${CONTACT_EMAIL}:`],
        items: [
            "Saber se tratamos seus dados e receber uma cópia deles.",
            "Corrigir dados errados ou incompletos.",
            "Apagar, bloquear ou anonimizar o que for desnecessário.",
            "Levar seus dados para outro serviço.",
            "Saber com quem compartilhamos e retirar seu consentimento.",
            "Reclamar à Autoridade Nacional de Proteção de Dados (ANPD).",
        ],
    },
    {
        id: "idade",
        title: "Idade mínima",
        paragraphs: [
            `O Codly é para pessoas com ${MINIMUM_AGE} anos ou mais. Menores de 18 anos devem usar com o conhecimento de um responsável. Se soubermos de uma conta de alguém com menos de ${MINIMUM_AGE} anos, ela será apagada.`,
        ],
    },
    {
        id: "seguranca",
        title: "Segurança e mudanças",
        paragraphs: [
            "Usamos conexão criptografada e controle de acesso para proteger seus dados. Nenhum sistema é totalmente seguro. Se houver um incidente que possa causar risco a você, avisaremos.",
            "Se esta política mudar, atualizamos a data no topo. Mudanças importantes serão avisadas no app.",
        ],
    },
];
