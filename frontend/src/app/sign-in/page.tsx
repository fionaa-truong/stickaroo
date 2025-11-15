
"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignIn() {
  const [userEmail, setEmail] = useState("");
  const [userPass, setPass] = useState("");

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

      <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-magenta to-chewed-gum text-white p-12">
        <h1 className="text-5xl font-extrabold mb-4 drop-shadow-md">
          Welcome Back!
        </h1>
        <p className="text-xl opacity-90 max-w-sm text-center">
          Log in to continue your sticker searching!
        </p>
      </div>



      <div className="flex flex-col justify-center items-center p-10">
        <div className="w-full max-w-md">

          <h2 className="text-4xl font-extrabold text-center mb-6 bg-gradient-to-r from-magenta to-chewed-gum bg-clip-text text-transparent">
            Login
          </h2>

          <div className="bg-baby-pink rounded-xl shadow-lg shadow-rose/40 p-8">

            <label className="block text-rose font-medium mb-1">Email</label>
            <input
              type="email"
              className="w-full rounded-lg bg-yellow-50 border-2 border-taffy text-lg px-3 py-2 mb-5 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              onChange={(e) => setEmail(e.target.value)}
            />

            <label className="block text-rose font-medium mb-1">Password</label>
            <input
              type="password"
              className="w-full rounded-lg bg-yellow-50 border-2 border-taffy text-lg px-3 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              onChange={(e) => setPass(e.target.value)}
            />

            <button className="w-full bg-lavender text-grape-jelly font-semibold py-3 rounded-lg shadow shadow-grape-jelly/40 hover:bg-magenta hover:text-white transition">
              Login
            </button>
          </div>

          <Link
            href="/sign-up"
            className="block mt-4 text-center text-rose hover:text-taffy transition"
          >
            Don’t have an account? Create one here!
          </Link>
        </div>
      </div>
    </div>
  );
}
