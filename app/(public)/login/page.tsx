// src/app/login/page.tsx
"use client";

import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  async function handleLogin() {
    document.cookie = "token=123; path=/";

    router.push("/dashboard");
  }

  return <button onClick={handleLogin}>Login</button>;
}