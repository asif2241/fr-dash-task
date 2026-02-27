import { createContext } from "react";

export type User = {
    id: number;
    email: string;
    token: string;
};

export type AuthContextType = {
    user: User | null;
    login: (userData: User) => void;
    logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);