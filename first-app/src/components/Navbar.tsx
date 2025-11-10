"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();

  const handleSignOut = () => signOut({ callbackUrl: "/login" });

  const linkClasses = (href: string) =>
    `px-4 py-2 font-medium transition-colors ${pathname === href
      ? "border-b-2 border-blue-600 text-blue-600"
      : "text-gray-800 hover:text-blue-600"
    }`;

  return (
    <nav className="bg-white shadow-md fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center h-16 px-4 overflow-x-auto whitespace-nowrap">
        <div className="text-xl font-bold text-gray-800 flex-shrink-0 mr-4">
          Poc
        </div>

        {session?.user && (
          <ul className="flex gap-6">
            <li>
              <Link href="/dashboard" className={linkClasses("/dashboard")}>
                Dashboard
              </Link>
            </li>
            <li>
              <Link href="/ssr" className={linkClasses("/ssr")}>
                SSR
              </Link>
            </li>
            <li>
              <Link href="/csr" className={linkClasses("/csr")}>
                CSR
              </Link>
            </li>
            <li>
              <Link href="/ssg" className={linkClasses("/ssg")}>
                SSG
              </Link>
            </li>

          </ul>
        )}

        <div className="flex items-center gap-4 flex-shrink-0 ml-4">
          {session?.user ? (
            <>
              <span className="font-medium text-gray-700">
                Hi, {session.user.name}
              </span>
              <button
                onClick={handleSignOut}
                className="text-red-500 px-3 py-1 rounded-md hover:underline transition"
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="text-blue-600 px-3 py-1 rounded-md hover:underline transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
