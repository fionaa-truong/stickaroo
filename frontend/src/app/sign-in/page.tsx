"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function SignIn() {
  const [userEmail, setEmail] = useState("");
  const [userPass, setPass] = useState("");

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <div className="flex flex-col items-center justify-center bg-gradient-to-br from-magenta to-chewed-gum p-12 text-white">
        <Image
          src="/overlay.svg"
          alt="overlay"
          fill
          className="absolute z-0 mt-24 object-cover opacity-50"
        />
        <h1 className="mb-4 text-center text-5xl font-extrabold drop-shadow-md">
          Welcome Back!
        </h1>
        <p className="max-w-sm text-center text-xl opacity-90">
          Log in to continue your sticker searching!
        </p>
      </div>

      <div className="flex flex-col items-center justify-center bg-warm-white p-10">
        <div className="w-full max-w-md">
          <h2 className="mb-6 bg-gradient-to-r from-magenta to-chewed-gum bg-clip-text text-center text-4xl font-extrabold text-transparent">
            Login
          </h2>

          <div className="rounded-xl bg-baby-pink p-8 shadow-lg shadow-rose/40">
            <label className="mb-1 block font-medium text-rose">Email</label>
            <input
              type="email"
              className="mb-5 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-magenta/50"
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label className="mb-1 block font-medium text-rose">Password</label>
            <input
              type="password"
              className="mb-6 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-magenta/50"
              onChange={(e) => setPass(e.target.value)}
              required
            />

            <button className="w-full rounded-lg bg-lavender py-3 font-semibold text-grape-jelly shadow shadow-grape-jelly/40 transition hover:bg-magenta hover:text-white">
              Login
            </button>
          </div>

          <Link
            href="/sign-up"
            className="mt-5 block text-center text-rose transition hover:text-taffy"
          >
            Don’t have an account? Create one here!
          </Link>
        </div>
      </div>
    </div>
  );
}
