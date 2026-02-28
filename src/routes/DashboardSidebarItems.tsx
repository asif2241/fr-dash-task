import AnalyticsDataPage from "@/pages/AnalyticsDataPage";
import Dashboard from "@/pages/DashboardPage";
import ProductsDataPage from "@/pages/ProductsDataPage";
import UnderConstruction from "@/pages/UnderConstructionPage";
import UsersDataPage from "@/pages/UsersDataPage";
import { BarChart3, HelpCircle, LayoutDashboard, Settings, ShoppingBag, Users, type LucideIcon } from "lucide-react";
import type { ComponentType } from "react";


export interface ISidebarItem {
    title: string;
    items: {
        title: string;
        url: string;
        component: ComponentType;
        icon?: LucideIcon
    }[];
}

export const adminSidebarItems: ISidebarItem[] = [
    {
        title: "Menu",
        items: [
            {
                title: "Dashboard",
                url: "/admin/dashboard",
                component: Dashboard,
                icon: LayoutDashboard
            },
            {
                title: "Products",
                url: "/admin/products",
                component: ProductsDataPage,
                icon: ShoppingBag
            },
            {
                title: "Analytics",
                url: "/admin/analytics",
                component: AnalyticsDataPage,
                icon: BarChart3
            },
            {
                title: "Users",
                url: "/admin/users",
                component: UsersDataPage,
                icon: Users
            },

        ],
    },
    {
        title: "General",
        items: [
            {
                title: "Setting",
                url: "/admin/under-construction",
                component: UnderConstruction,
                icon: Settings
            },
            {
                title: "Help",
                url: "/admin/under-construction",
                component: UnderConstruction,
                icon: HelpCircle
            },
        ]
    }

];