import { useAuth } from "@/context/useAuth";
import type { ReactNode } from "react";
import { Navigate } from "react-router";

export default function PrivateRoute({ children }: { children: ReactNode }) {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
}