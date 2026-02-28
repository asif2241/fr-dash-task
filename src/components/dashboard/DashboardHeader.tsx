import { Search, Mail, Bell, Command } from "lucide-react";
import { useAuth } from "@/context/useAuth";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function DashboardHeader() {
    const { user } = useAuth();

    return (
        <header className="flex items-center justify-between bg-white/50 dark:bg-zinc-900/50 p-3 rounded-2xl mb-6 backdrop-blur-sm border border-white/20">
            {/* Left: Search Bar */}
            <div className="relative w-full max-w-md group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-green-600 transition-colors" />
                <Input
                    placeholder="Search task"
                    className="pl-10 pr-12 bg-white dark:bg-zinc-800 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-green-500/50"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 bg-zinc-100 dark:bg-zinc-700 px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-600 text-[10px] text-zinc-400 font-mono">
                    <Command size={10} /> F
                </div>
            </div>

            {/* Right: Actions & User Info */}
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <button className="h-10 w-10 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 hover:bg-zinc-50 transition-colors border border-zinc-100 dark:border-zinc-700">
                        <Mail size={18} className="text-zinc-500" />
                    </button>
                    <button className="h-10 w-10 flex items-center justify-center rounded-full bg-white dark:bg-zinc-800 hover:bg-zinc-50 transition-colors border border-zinc-100 dark:border-zinc-700 relative">
                        <Bell size={18} className="text-zinc-500" />
                        <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white dark:border-zinc-800" />
                    </button>
                </div>

                <div className="flex items-center gap-3 pl-2 border-l border-zinc-200 dark:border-zinc-700">
                    <Avatar className="h-10 w-10 border-2 border-green-100 dark:border-green-900/30">
                        <AvatarImage src={""} alt={user?.email} />
                        <AvatarFallback className="bg-gradient-to-br from-green-400 to-green-800 text-white font-bold">
                            {user?.email?.charAt(0) || "U"}
                        </AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block">
                        <p className="text-sm font-bold leading-none text-zinc-900 dark:text-white">
                            {user?.email || "Guest User"}
                        </p>
                        <p className="text-[11px] text-zinc-400 mt-1">
                            {user?.email || "guest@example.com"}
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}