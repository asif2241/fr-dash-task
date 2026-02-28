import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { User } from "@/types/dashboard";

export function UserTable({ users }: { users: User[] }) {
    return (
        <Card className="col-span-3 border-0 shadow-md bg-white dark:bg-zinc-900">
            <CardHeader className="pb-2 flex flex-row items-center justify-between">
                <CardTitle className="text-sm font-bold uppercase tracking-widest text-zinc-500">Recent Users</CardTitle>
                <Badge variant="secondary" className="bg-green-100 text-green-800">
                    {users.filter(u => u.status === "active").length} Active
                </Badge>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Joined</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map(user => (
                            <TableRow key={user.id}>
                                <TableCell className="font-semibold">{user.name}</TableCell>
                                <TableCell>
                                    <Badge className={user.status === "active" ? "bg-green-100 text-green-700" : ""}>
                                        {user.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-zinc-400">{user.joinDate}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}