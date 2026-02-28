/* eslint-disable @typescript-eslint/no-explicit-any */
import { TrafficChart } from "@/components/dashboard/TrafficChart";
import { useEffect, useState } from "react";

export default function AnalyticsDataPage() {
    const [analytics, setAnalytics] = useState<any>(null);

    useEffect(() => {
        fetch("https://task-api-eight-flax.vercel.app/api/analytics")
            .then(r => r.json())
            .then(setAnalytics);
    }, []);
    if (!analytics) return <div className="p-8 text-center">Loading...</div>;

    return (
        <div>
            <header>
                <h1 className="font-bold text-3xl">Analytics</h1>
            </header>
            <div className="">
                <TrafficChart data={analytics}></TrafficChart>
            </div>
        </div>
    )
}
