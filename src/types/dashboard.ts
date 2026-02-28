export interface OverviewData {
    totalUsers: number;
    activeUsers: number;
    revenue: number;
    growth: number;
}
export const Role = {
    ADMIN: "admin",
    USER: "user",
} as const

export type Role = typeof Role[keyof typeof Role]

export interface User {
    id: number;
    name: string;
    email: string;
    status: "active" | "inactive";
    joinDate: string;
    role?: Role;
}

export interface AnalyticsData {
    date: string;
    views: number;
    clicks: number;
    conversions: number;
}

export interface Product {
    id: number;
    name: string;
    price: number;
    sales: number;
    category: string;
}

export const GREENS = ["#166534", "#16a34a", "#4ade80", "#bbf7d0"];