import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GREENS, type Product } from "@/types/dashboard";

interface ProductSalesPieProps {
    products: Product[];
}

export function ProductSalesPie({ products }: ProductSalesPieProps) {
    return (
        <Card className="border-0 shadow-md bg-white dark:bg-zinc-900">
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-500">
                    Product Sales
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
                <ResponsiveContainer width="100%" height={190}>
                    <PieChart>
                        <Pie
                            data={products}
                            dataKey="sales"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={85}
                            paddingAngle={3}
                        >
                            {products.map((_, i) => (
                                <Cell key={`cell-${i}`} fill={GREENS[i % GREENS.length]} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                borderRadius: 10,
                                border: "none",
                                boxShadow: "0 4px 20px rgba(0,0,0,.1)",
                            }}
                        />
                    </PieChart>
                </ResponsiveContainer>

                {/* Custom Legend */}
                <div className="mt-1 w-full space-y-1.5">
                    {products.map((p, i) => (
                        <div key={p.id} className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                                <span
                                    className="h-2 w-2 rounded-full"
                                    style={{ background: GREENS[i % GREENS.length] }}
                                />
                                <span className="text-zinc-600 dark:text-zinc-300 truncate max-w-[120px]">
                                    {p.name}
                                </span>
                            </div>
                            <span className="font-bold text-zinc-800 dark:text-zinc-100">
                                {p.sales}
                            </span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}