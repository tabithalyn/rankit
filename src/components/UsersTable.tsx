import { getUsers } from "@/server/users";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import DeleteUserButton from "./DeleteUserButton";
import { User } from "@/db/schema";
import EditUserButton from "./EditUserButton";
import Link from "next/link";

export default async function UsersTable() {
  const users = await getUsers();

  return (
    <Table>
      <TableCaption>A list users.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Email</TableHead>
          <TableHead>Username</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {users.map((user:User) => (
          <TableRow key={user.id}>
            <TableCell className="font-medium">{user.email}</TableCell>
            <TableCell>
              <Link href={`/dashboard/${user.id}`}>
                {user.username}
              </Link>
            </TableCell>
            <TableCell>{user.createdAt?.toLocaleString()}</TableCell>
            <TableCell className="text-right">
              <EditUserButton user={user} />
              <DeleteUserButton userId={user.id} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}