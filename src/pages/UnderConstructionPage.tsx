import { ArrowLeft, Construction } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

interface UnderConstructionProps {
    title?: string;
}

export default function UnderConstruction({ title = "This Page is" }: UnderConstructionProps) {
    const navigate = useNavigate();

    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center p-6 text-center">
            <div className="relative mb-6">
                {/* Animated Background Pulse */}
                <div className="absolute inset-0 animate-ping rounded-full bg-green-100 dark:bg-green-900/20 opacity-75" />

                <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl bg-white dark:bg-zinc-900 shadow-xl border border-zinc-100 dark:border-zinc-800">
                    <Construction size={48} className="text-green-600" />
                </div>
            </div>

            <h1 className="text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
                {title} Under Construction
            </h1>

            <p className="mt-4 max-w-[400px] text-zinc-500 dark:text-zinc-400">
                Our team is working hard to bring this feature to life.
                Check back soon for the full experience!
            </p>

            <div className="mt-8 flex items-center gap-4">
                <Button
                    variant="outline"
                    onClick={() => navigate(-1)}
                    className="rounded-xl border-zinc-200"
                >
                    <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
                </Button>
                <Button
                    className="rounded-xl bg-green-600 hover:bg-green-700"
                    onClick={() => navigate("/admin")}
                >
                    Back to Dashboard
                </Button>
            </div>

            {/* Decorative progress bar mock */}
            <div className="mt-12 w-full max-w-xs">
                <div className="flex justify-between text-xs font-bold uppercase text-zinc-400 mb-2">
                    <span>Development Progress</span>
                    <span>75%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div className="h-full bg-green-600 rounded-full w-[75%]" />
                </div>
            </div>
        </div>
    );
}