/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { Users, TrendingUp, DollarSign, Activity, RefreshCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/dashboard/StatCard";
import { TrafficChart } from "@/components/dashboard/TrafficChart";
import { ProductSalesPie } from "@/components/dashboard/ProductSalesPie";
import { ConversionBarChart } from "@/components/dashboard/ConversionBarChart";
import { UserTable } from "@/components/dashboard/UserTable";


export default function Dashboard() {
    const [data, setData] = useState<any>(null);

    useEffect(() => {
        fetch("https://task-api-eight-flax.vercel.app/api/dashboard")
            .then(r => r.json())
            .then(setData);
    }, []);

    if (!data) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div className="p-6 min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* <DashboardHeader /> */}
            {/* Dashboard Title & Buttons */}
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Dashboard</h1>
                    <p className="text-zinc-400">Plan, prioritize, and accomplish your tasks with ease.</p>
                </div>
                <Button variant="outline" size="sm" className="gap-2">
                    <RefreshCcw size={14} /> Refresh
                </Button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard title="Total Users" value={data.overview.totalUsers.toLocaleString()} change="+12.4%" icon={<Users size={18} />} />
                <StatCard title="Active Users" value={data.overview.activeUsers.toLocaleString()} change="+8.1%" icon={<Activity size={18} />} accent="bg-emerald-700" />
                <StatCard title="Revenue" value={`$${data.overview.revenue.toLocaleString()}`} change="+23.5%" icon={<DollarSign size={18} />} />
                <StatCard title="Growth" value={`${data.overview.growth}%`} change="+4.2%" icon={<TrendingUp size={18} />} accent="bg-lime-700" />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
                <TrafficChart data={data.analytics} />
                <ProductSalesPie products={data.products} />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-5">
                <ConversionBarChart data={data.analytics} />
                <UserTable users={data.users} />
            </div>
        </div>
    );
}