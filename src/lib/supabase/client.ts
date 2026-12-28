// Conexão do app com o Supabase: o login e o envio da foto de perfil.
// Usa a chave pública (anon): quem libera os dados e cada envio é a API.
import { createClient } from "@supabase/supabase-js";

export const SESSION_KEY = "codly-auth";

export const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "http://localhost",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sem-chave",
    { auth: { storageKey: SESSION_KEY } },
);
