import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginRequest, type LoginData } from "../services/auth";
import { getUserById } from "../services/user";
import { registerLogoutHandler } from "../utils/authEvents";

type User = {
    id: string
    name?: string
    email: string
    role: "teacher" | "student"
};

type AuthContextType = {
    user: User | null
    token: string | null
    isAuthenticated: boolean
    login: (data: LoginData) => Promise<void>
    logout: () => Promise<void>
};

const AuthContext = createContext({} as AuthContextType);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);

    useEffect(() => {
        async function loadStorageData() {
            const storedToken = await AsyncStorage.getItem("token");
            const storedUser = await AsyncStorage.getItem("user");

            if (storedToken && storedUser) {
                setToken(storedToken);
                setUser(JSON.parse(storedUser));
            }
        }

        loadStorageData();
    }, [])

    useEffect(() => {
        registerLogoutHandler(() => {
            setUser(null);
            setToken(null);
        });
    }, [])

    async function login(data: LoginData) {
        const response = await loginRequest(data);

        const token = response.token;
        const baseUser = response.user;

        const fullUser = await getUserById(baseUser.id!, token);

        const user = {
            ...baseUser,
            name: fullUser.name
        };

        setToken(token);
        setUser(user);

        await AsyncStorage.setItem("token", token);

        await AsyncStorage.setItem("user", JSON.stringify(user));
    }

    async function logout() {
        setToken(null);
        setUser(null);

        await AsyncStorage.removeItem("token");
        await AsyncStorage.removeItem("user");
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                isAuthenticated: !!token,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext);
}