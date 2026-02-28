import { useId } from "react";
import { SearchIcon } from "lucide-react";
import { useSearchParams } from "react-router";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { Role } from "@/types/dashboard";

export const UsersFilters = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const id = useId();

    // Helper to update specific search params without losing others
    const updateParams = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams);
        if (value && value !== "all") {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        // Always reset to page 1 when a filter changes
        params.set("page", "1");
        setSearchParams(params);
    };

    return (
        <div className="flex flex-wrap items-end gap-4 mb-6 p-4 bg-white dark:bg-zinc-900 rounded-xl border border-zinc-100 dark:border-zinc-800 shadow-sm">

            {/* 1. Search by Email */}
            <div className="space-y-2">
                <Label htmlFor={id} className="text-xs font-bold uppercase text-zinc-500">Search Email</Label>
                <div className="relative max-w-[240px]">
                    <Input
                        onChange={(e) => updateParams("searchEmail", e.target.value)}
                        id={id}
                        className="ps-9 pe-9 rounded-lg border-zinc-200"
                        placeholder="john@example.com"
                        type="search"
                        value={searchParams.get("searchEmail") || ""}
                    />
                    <div className="absolute inset-y-0 start-0 flex items-center ps-3 text-zinc-400">
                        <SearchIcon size={14} />
                    </div>
                </div>
            </div>

            {/* 2. Limit */}
            <div className="space-y-2">
                <Label className="text-xs font-bold uppercase text-zinc-500">Results</Label>
                <Select
                    value={searchParams.get("limit") || "10"}
                    onValueChange={(val) => updateParams("limit", val)}
                >
                    <SelectTrigger className="w-[80px] rounded-lg">
                        <SelectValue placeholder="10" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="20">20</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* 3. User Role */}
            <div className="space-y-2">
                <Label className="text-xs font-bold uppercase text-zinc-500">Role</Label>
                <Select
                    value={searchParams.get("role") || "all"}
                    onValueChange={(val) => updateParams("role", val)}
                >
                    <SelectTrigger className="w-[140px] rounded-lg">
                        <SelectValue placeholder="All Roles" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Roles</SelectItem>
                        {Object.values(Role).map((role) => (
                            <SelectItem key={role} value={role}>
                                {role.charAt(0).toUpperCase() + role.slice(1)}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* 4. Sorting */}
            <div className="space-y-2">
                <Label className="text-xs font-bold uppercase text-zinc-500">Sort By</Label>
                <Select
                    value={searchParams.get("sort") || "-joinDate"}
                    onValueChange={(val) => updateParams("sort", val)}
                >
                    <SelectTrigger className="w-[160px] rounded-lg">
                        <SelectValue placeholder="Newest First" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="-joinDate">Newest First</SelectItem>
                        <SelectItem value="joinDate">Oldest First</SelectItem>
                        <SelectItem value="name">Name (A-Z)</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Clear Filters Button */}
            <button
                onClick={() => setSearchParams({})}
                className="text-xs text-green-600 hover:text-green-700 font-medium pb-2 underline underline-offset-4"
            >
                Clear All
            </button>
        </div>
    );
};