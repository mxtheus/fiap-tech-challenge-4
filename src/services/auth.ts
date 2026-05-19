import { jwtDecode } from "jwt-decode";

const API_URL = process.env.EXPO_PUBLIC_API_URL;

export type LoginData = {
    email: string
    password: string
};

type JwtPayload = {
    id: string
    email: string
    role: "teacher" | "student"
};

export async function loginRequest(data: LoginData) {
    const res = await fetch(
        `${API_URL}/user/signin`,
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        }
    );

    const response = await res.json();

    if (!res.ok) {
        throw new Error(
            response?.message ||
            response?.error ||
            "Credenciais inválidas"
        );
    }

    const token = response.token;

    const decoded = jwtDecode<JwtPayload>(token);

    const user = {
        id: decoded.id,
        role: decoded.role,
        email: decoded.email
    };

    return { token, user };
}