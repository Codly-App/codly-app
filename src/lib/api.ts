// Conexão com a API do Codly, enviando o token de login em cada pedido.
import axios from "axios";
import { getAccessToken } from "@/lib/auth";

export const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
});

api.interceptors.request.use(async (config) => {
    const token = await getAccessToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});
