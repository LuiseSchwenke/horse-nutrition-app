"use client";

import Link from "next/link";

export default function PublicNavbar() {
  return (
    <nav className="p-4 border-b flex justify-between">
      <h1>Horse Planner 🐎</h1>

      <Link href="/login">Login</Link>
    </nav>
  );
}