import { createUser } from "./actions/user";

export function UserForm() {
  return (
    <form action={createUser}>
      <input type="text" placeholder="Enter your name" name="name" />
      <input type="email" placeholder="Enter your email" name="email1" />
      <button type="submit">Add user</button>
    </form>
  );
}