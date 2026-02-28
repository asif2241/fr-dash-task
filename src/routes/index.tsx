import App from "@/App";
import Login from "@/pages/Login";
import { createBrowserRouter, Navigate } from "react-router";
import PrivateRoute from "./PrivateRoutes";
import DashboardLayout from "@/components/layouts/DashboardLayout";
import { generateRoutes } from "@/utils/generateRoutes";
import { adminSidebarItems } from "./DashboardSidebarItems";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: App
    },
    {
        path: "/login",
        Component: Login
    },
    {
        path: "/admin",
        element: (
            <PrivateRoute>
                <DashboardLayout />
            </PrivateRoute>
        ),
        children: [
            {
                index: true, element: <Navigate to="/admin/dashboard" />
            },
            ...generateRoutes(adminSidebarItems)
        ]
    }
])