// Conexão do app com o Supabase, usada só para enviar a foto de perfil.
// Usa a chave pública (anon): quem libera cada envio é a API, com um endereço de uso único.
import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
    { auth: { persistSession: false, autoRefreshToken: false } },
);
