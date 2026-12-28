// Endereço para onde os links enviados por e-mail devem voltar.
// Dentro do app de celular o endereço é local, por isso vale o do site publicado.
import { Capacitor } from "@capacitor/core";

export function siteUrl(path = "/") {
    const origin = Capacitor.isNativePlatform()
        ? "https://plataforma.codly.app.br"
        : window.location.origin;

    return `${origin}${path}`;
}
