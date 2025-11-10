"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);

    const res = await signIn("credentials", {
      redirect: false,
      username: form.get("username"),
      password: form.get("password"),
      callbackUrl: "/dashboard",
    });

    if (res?.error) {
      setError("Invalid username or password");
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input name="username" placeholder="Username" required className="border p-2 rounded-lg" />
      <input name="password" type="password" placeholder="Password" required className="border p-2 rounded-lg" />
      <button type="submit" className="flex items-center justify-center gap-3 w-full bg-white border border-gray-300 rounded-xl py-3 px-4 shadow-md hover:shadow-lg transition hover:bg-gray-100 font-medium">Login</button>
      {error && <p>{error}</p>}
    </form>
  );
}
