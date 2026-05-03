"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";
import logoFull from "../public/logo-full.png";

export default function ProtectedNavbar() {
  const router = useRouter();
  const [plansOpen, setPlansOpen] = useState(false);

  function logout() {
    document.cookie = "token=; path=/; max-age=0";
    router.push("/login");
  }

  return (
    <nav className="w-full px-6 py-3 border-b bg-white flex items-center justify-between">
      {/* LEFT: Logo */}
      <div className="flex items-center">
        <Image src={logoFull} alt="Logo" height={50} />
      </div>

      {/* CENTER: Links */}
      <div className="flex items-center gap-8 text-sm font-medium text-gray-700">
        <Link
          href="/dashboard"
          className="hover:text-black transition"
        >
          Overview
        </Link>

        {/* Dropdown */}
        <div className="relative">
          <button
            onClick={() => setPlansOpen(!plansOpen)}
            className="hover:text-black transition flex items-center gap-1"
          >
            Plans ▾
          </button>

          {plansOpen && (
            <div className="absolute mt-2 w-48 bg-white border rounded-md shadow-md z-50">
              <Link
                href="/plans/horse-1"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Horse 1 – Active
              </Link>
              <Link
                href="/plans/horse-2"
                className="block px-4 py-2 hover:bg-gray-100 text-gray-400"
              >
                Horse 2 – Inactive
              </Link>
              <Link
                href="/plans/horse-3"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Horse 3 – Active
              </Link>
            </div>
          )}
        </div>

        <Link
          href="/food"
          className="hover:text-black transition"
        >
          Create
        </Link>

        <Link
          href="/settings"
          className="hover:text-black transition"
        >
          Settings
        </Link>
      </div>

      {/* RIGHT: Logout */}
      <div>
        <button
          onClick={logout}
          className="text-sm text-red-500 hover:text-red-700 transition"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}