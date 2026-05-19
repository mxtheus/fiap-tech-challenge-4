import AsyncStorage from "@react-native-async-storage/async-storage";
import { triggerLogout } from "../utils/authEvents";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export async function apiRequest<T>(
    path: string,
    options?: RequestInit & {
        token?: string
    }
): Promise<T> {
    const token = options?.token ??
        (await AsyncStorage.getItem("token"));

    const hasBody = options?.body !== undefined;

    const res = await fetch(
        `${API_URL}${path}`,
        {
            ...options,
            headers: {
                ...(hasBody && {
                    "Content-Type": "application/json"
                }),
                ...(token && {
                    Authorization: `Bearer ${token}`
                }),
                ...options?.headers
            }
        }
    );

    let data;
    try {
        data = await res.json();
    } catch {
        data = null;
    }

    if (res.status === 401) {
        await AsyncStorage.removeItem("token");
        await AsyncStorage.removeItem("user");

        triggerLogout();

        throw new Error("Sessão expirada. Faça login novamente.");
    }

    if (!res.ok) {
        throw new Error(
            data?.message ||
            data?.error ||
            "Erro na requisição"
        );
    }

    return data;
}