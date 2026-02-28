/* eslint-disable @typescript-eslint/no-explicit-any */
import { ProductSalesPie } from "@/components/dashboard/ProductSalesPie";
import { useEffect, useState } from "react";

export default function ProductsDataPage() {
    const [products, setProducts] = useState<any>(null);

    useEffect(() => {
        fetch("https://task-api-eight-flax.vercel.app/api/products")
            .then(r => r.json())
            .then(setProducts);
    }, []);
    if (!products) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div>
            <header>
                <h1 className="font-bold text-3xl">Products Data</h1>
            </header>
            <div className="max-w-[500px]">
                <ProductSalesPie products={products}></ProductSalesPie>
            </div>
        </div>
    )
}
