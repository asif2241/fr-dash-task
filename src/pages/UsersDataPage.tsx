/* eslint-disable @typescript-eslint/no-explicit-any */
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import type { User } from "@/types/dashboard";
import { UsersFilters } from "@/components/dashboard/UsersFIlters";
import { useEffect, useState } from "react";
import { EllipsisIcon } from "lucide-react";

export default function UsersTablePage() {

    const [users, setUsers] = useState<any>(null);

    useEffect(() => {
        fetch("https://task-api-eight-flax.vercel.app/api/users")
            .then(r => r.json())
            .then(setUsers);
    }, []);
    if (!users) return <div className="p-8 text-center">Loading...</div>;



    return (
        <div className="space-y-4">
            <header>
                <h1 className="font-bold text-3xl">Manage Users</h1>
            </header>
            <UsersFilters />

            <div className="rounded-xl border bg-white dark:bg-zinc-900 overflow-hidden">
                <Table className="border-separate border-spacing-0">
                    <TableHeader className="bg-zinc-50 dark:bg-zinc-800">
                        <TableRow>
                            <TableHead className="font-bold">Name</TableHead>
                            <TableHead className="text-center font-bold">Email</TableHead>
                            <TableHead className="text-center font-bold">Status</TableHead>
                            <TableHead className="text-center font-bold">Join Date</TableHead>
                            <TableHead className="text-right font-bold">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users?.map((user: User) => (
                            <TableRow key={user.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/50">
                                <TableCell className="font-medium">{user?.name ? user.name : "N/A"}</TableCell>
                                <TableCell className="text-center text-zinc-500">{user?.email}</TableCell>
                                <TableCell className="text-center">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.status === "active"
                                        ? "bg-green-100 text-green-700"
                                        : "bg-red-100 text-red-700"
                                        }`}>
                                        {user?.status.toUpperCase()}
                                    </span>
                                </TableCell>
                                <TableCell className="text-center text-zinc-500">
                                    {new Date(user.joinDate).toLocaleDateString()}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end items-center gap-2">
                                        <Button
                                            // onClick={() => handleAction(user.id, user.status)}
                                            variant="outline"
                                            size="sm"
                                        >
                                            <EllipsisIcon></EllipsisIcon>
                                        </Button>
                                        {/* <UpdateUserRole id={user.id.toString()} /> */}
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

        </div>
    );
}