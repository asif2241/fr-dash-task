import { useContext } from "react";
import { AuthContext } from "./AuthContext";

//  Custom hook (cleaner usage)
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
};