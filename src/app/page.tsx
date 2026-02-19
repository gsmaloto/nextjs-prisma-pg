import { prisma } from "@/lib/prisma";
import { UserForm } from "./user-form";

export default async function Home() {
  const users = await prisma.user.findMany();

  return (
    <div>
      <h1>Add user</h1>
      <UserForm />
      {users.map((user) => (
        <div key={user.id}>
          <table>
            <tbody>
              <tr>
                <td>{user.id}</td>
                <td>{user.email}</td>
                <td>{user.name}</td>
              </tr>
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}


