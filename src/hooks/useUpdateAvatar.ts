// Troca a foto de perfil: confere o arquivo, pede o envio à API, envia a imagem ao Supabase
// e avisa a API para gravar a foto no perfil. Depois recarrega o perfil.
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PROFILE_KEY } from "@/hooks/useProfile";
import { api } from "@/lib/api";
import { supabase } from "@/lib/supabase/client";

export const AVATAR_TYPES = ["image/png", "image/jpeg", "image/webp"];
export const AVATAR_MAX_BYTES = 2 * 1024 * 1024;
const BUCKET = "avatars";

interface UploadTicket {
    path: string;
    token: string;
}

export function validateAvatar(file: File): string | null {
    if (!AVATAR_TYPES.includes(file.type)) {
        return "Use uma imagem PNG, JPEG ou WebP.";
    }

    return file.size > AVATAR_MAX_BYTES
        ? "A foto pode ter no máximo 2 MB."
        : null;
}

export function useUpdateAvatar() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (file: File) => {
            const invalid = validateAvatar(file);

            if (invalid) throw new Error(invalid);

            const { data: ticket } = await api.post<UploadTicket>(
                "/me/avatar/upload-url",
                { contentType: file.type },
            );
            const uploaded = await supabase.storage
                .from(BUCKET)
                .uploadToSignedUrl(ticket.path, ticket.token, file, {
                    contentType: file.type,
                });

            if (uploaded.error) throw uploaded.error;

            await api.put("/me/avatar", { path: ticket.path });
        },
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: PROFILE_KEY }),
    });
}
