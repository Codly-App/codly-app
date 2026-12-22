// Cria a chave que assina o app Android e mostra o que cadastrar no GitHub e no Firebase.
// Rode uma vez só e guarde a pasta: sem essa chave não dá para atualizar o app publicado.
import { execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import {
    existsSync,
    mkdirSync,
    readFileSync,
    rmSync,
    writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const folder = process.argv[2] ?? join(homedir(), "codly-chave");
const file = (name) => join(folder, name);

if (existsSync(file("codly.p12"))) {
    console.error(`Já existe uma chave em ${folder}. Nada foi alterado.`);
    process.exit(1);
}

const openssl =
    [
        "C:\\Program Files\\Git\\mingw64\\bin\\openssl.exe",
        "C:\\Program Files\\Git\\usr\\bin\\openssl.exe",
    ].find(existsSync) ?? "openssl";
const password = randomBytes(24).toString("base64url");
const run = (args) =>
    execFileSync(openssl, args, {
        env: { ...process.env, KEY_PASSWORD: password, MSYS_NO_PATHCONV: "1" },
        stdio: ["ignore", "pipe", "pipe"],
    }).toString();

mkdirSync(folder, { recursive: true });
run([
    "req",
    "-x509",
    "-newkey",
    "rsa:2048",
    "-sha256",
    "-days",
    "10950",
    "-nodes",
    "-subj",
    "/CN=Codly/O=Codly/C=BR",
    "-keyout",
    file("key.pem"),
    "-out",
    file("cert.pem"),
]);
run([
    "pkcs12",
    "-export",
    "-name",
    "codly",
    "-inkey",
    file("key.pem"),
    "-in",
    file("cert.pem"),
    "-out",
    file("codly.p12"),
    "-passout",
    "env:KEY_PASSWORD",
]);

const prints = ["-sha1", "-sha256"].map((kind) =>
    run([
        "x509",
        "-in",
        file("cert.pem"),
        "-noout",
        "-fingerprint",
        kind,
    ]).trim(),
);

rmSync(file("key.pem"));
writeFileSync(
    file("ANDROID_KEYSTORE_BASE64.txt"),
    readFileSync(file("codly.p12")).toString("base64"),
);
writeFileSync(file("ANDROID_KEYSTORE_PASSWORD.txt"), password);

console.log(`Chave criada em ${folder}\n`);
console.log(
    "No Firebase, no app Android, cadastre as duas impressões digitais:",
);
console.log(prints.join("\n"));
console.log(
    "\nNo GitHub, crie os segredos com o conteúdo dos arquivos .txt dessa pasta.",
);
