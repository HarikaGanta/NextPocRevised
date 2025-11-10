import type { NextAuthOptions } from "next-auth";
import { googleProvider } from "./googleProvider";
import { credentialsProvider } from "./credentialsProvider";
import { mockGoogleUsers } from "@/lib/Data";

declare module "next-auth" {
  interface Session {
    user: {
      id?: string;
      role?: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
  interface User {
    role?: string;
  }
}

declare module "next-auth/adapters" {
  interface AdapterUser {
    role?: string;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [googleProvider, credentialsProvider],
  callbacks: {
    async jwt({ token, user, account }) {
      if (user && account?.provider=="credentials") {
        token.role = user.role;
      }
      if (account?.provider === "google" && user?.email) {
        const googleUser = mockGoogleUsers.find((u) => u.email === user.email);
        token.role = googleUser?.role ?? "user"; 
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub;
        session.user.role = (token as any).role;
      }
      return session;
    },
  },
};
