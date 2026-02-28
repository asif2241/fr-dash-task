import { Card, CardContent } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatCardProps {
    title: string;
    value: string | number;
    change: string;
    positive?: boolean;
    icon: React.ReactNode;
    accent?: string;
}

export function StatCard({ title, value, change, positive = true, icon, accent = "bg-green-900" }: StatCardProps) {
    return (
        <Card className="relative overflow-hidden border-0 shadow-md bg-white dark:bg-zinc-900">
            <div className={`absolute top-0 left-0 h-full w-1 ${accent}`} />
            <CardContent className="p-5">
                <div className="flex items-start justify-between">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">{title}</p>
                        <p className="mt-1 text-3xl font-black text-zinc-900 dark:text-white">{value}</p>
                    </div>
                    <div className={`rounded-xl p-2.5 ${accent} text-white`}>{icon}</div>
                </div>
                <div className={`mt-3 flex items-center gap-1 text-xs font-semibold ${positive ? "text-green-600" : "text-red-500"}`}>
                    {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {change}
                    <span className="font-normal text-zinc-400 ml-1">vs last month</span>
                </div>
            </CardContent>
        </Card>
    );
}