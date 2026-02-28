import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, MousePointer, ShoppingBag } from "lucide-react";
import type { AnalyticsData } from "@/types/dashboard";

interface ConversionBarChartProps {
    data: AnalyticsData[];
}

export function ConversionBarChart({ data }: ConversionBarChartProps) {
    // Helper to sum up totals for the quick stats row
    const stats = [
        {
            icon: <Eye size={14} />,
            label: "Total Views",
            val: data.reduce((a, d) => a + d.views, 0).toLocaleString()
        },
        {
            icon: <MousePointer size={14} />,
            label: "Total Clicks",
            val: data.reduce((a, d) => a + d.clicks, 0).toLocaleString()
        },
        {
            icon: <ShoppingBag size={14} />,
            label: "Conversions",
            val: data.reduce((a, d) => a + d.conversions, 0).toLocaleString()
        },
    ];

    return (
        <Card className="col-span-2 border-0 shadow-md bg-white dark:bg-zinc-900">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-500">
                    Daily Conversions
                </CardTitle>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                        <XAxis
                            dataKey="date"
                            tick={{ fontSize: 11, fill: "#a1a1aa" }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fontSize: 11, fill: "#a1a1aa" }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <Tooltip
                            contentStyle={{
                                borderRadius: 10,
                                border: "none",
                                boxShadow: "0 4px 20px rgba(0,0,0,.1)"
                            }}
                        />
                        <Bar dataKey="conversions" fill="#16a34a" radius={[6, 6, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>

                {/* Quick Stats Row */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                    {stats.map((s) => (
                        <div key={s.label} className="rounded-xl bg-zinc-50 dark:bg-zinc-800 p-3 text-center">
                            <div className="mx-auto mb-1 flex h-7 w-7 items-center justify-center rounded-lg bg-green-100 text-green-700">
                                {s.icon}
                            </div>
                            <p className="text-xs text-zinc-400">{s.label}</p>
                            <p className="text-sm font-black text-zinc-800 dark:text-white">{s.val}</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}