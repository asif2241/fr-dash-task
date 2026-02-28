import { useAuth } from "@/context/useAuth";
import { Navigate } from "react-router";

// Use "children" prop - this is a standard Functional Component
export default function PrivateRoute({ children }: { children: React.ReactNode }) {
    const { user } = useAuth(); // This will now work because it's called during render

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return <>{children}</>;
}