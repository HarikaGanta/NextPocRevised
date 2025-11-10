'use client'
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { useEffect } from "react";
import {RoleProtectedProps} from '@/types/RoleProtectedProps'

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

export default function RoleProtected({ allowedRoles, children }: RoleProtectedProps) {
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "loading") return;
    console.log(session?.user?.role)
    if (!session || !allowedRoles.includes(session?.user?.role ?? "")) {
      redirect("/notauthorized"); 
    }
  }, [session, status, allowedRoles]);

  if (status === "loading" || !session || !allowedRoles.includes(session?.user?.role ?? "")) {
    return <p className="p-4">Checking permissions...</p>; 
  }

  return <>{children}</>;
}
