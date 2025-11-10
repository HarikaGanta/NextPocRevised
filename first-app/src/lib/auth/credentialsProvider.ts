import CredentialsProvider from "next-auth/providers/credentials";
import { mockUsers } from "@/lib/Data";

export const credentialsProvider = CredentialsProvider({
  name: "Credentials",
  credentials: {
    username: { label: "username", type: "text", placeholder: "jsmith" },
    password: { label: "password", type: "password" },
  },
  async authorize(credentials) {
    const user = mockUsers.find(
      (u) =>
        u.username == credentials?.username &&
        u.password == credentials?.password
    );
    
    if (user) {
      console.log(user?.role);
      return {
        id: user.id ?? user.username,
        name: user.username,
        email: user.email ?? undefined,
        role: user.role,
      };
    }

    return null;
  },
});
