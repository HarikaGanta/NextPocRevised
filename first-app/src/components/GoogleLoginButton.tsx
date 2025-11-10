"use client";

import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc"; 

export default function GoogleLoginButton() {
  return (
    <button
      onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
      className="flex items-center justify-center gap-3 w-full bg-white border border-gray-300 rounded-lg py-3 px-4 shadow-md hover:shadow-lg transition hover:bg-gray-100 font-medium"
    >
      <FcGoogle size={24} />
      Sign in with Google
    </button>
  );
}
