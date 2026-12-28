// Diz se a pessoa está num iPhone, pelo navegador, e ainda não colocou o Codly na tela inicial.
import { Capacitor } from "@capacitor/core";

const KEY = "codly-ios-install-dismissed";
const HIDE_MS = 7 * 24 * 60 * 60 * 1000;

export function shouldOfferIosInstall() {
    const nav = navigator as Navigator & { standalone?: boolean };
    const installed =
        nav.standalone === true ||
        window.matchMedia("(display-mode: standalone)").matches;
    const dismissed = Number(localStorage.getItem(KEY) ?? 0);

    return (
        /iPhone|iPod/.test(nav.userAgent) &&
        !Capacitor.isNativePlatform() &&
        !installed &&
        Date.now() - dismissed > HIDE_MS
    );
}

export function isInsideSocialApp() {
    return /Instagram|FBAN|FBAV|TikTok|LinkedInApp/.test(navigator.userAgent);
}

export function dismissIosInstall() {
    localStorage.setItem(KEY, String(Date.now()));
}
