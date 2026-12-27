// Endereço público onde qualquer pessoa confere se um certificado é verdadeiro.
const SITE = "https://plataforma.codly.app.br";

export function certificateLink(code: string) {
    return `${SITE}/certificate/?code=${code}`;
}
