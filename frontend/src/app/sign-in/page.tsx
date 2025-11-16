<<<<<<< HEAD

=======
>>>>>>> 9633da0cc4963a9ee1f2e43bb43491357c2ce191
"use client";

import { useState } from "react";
import Link from "next/link";

export default function SignIn() {
  const [userEmail, setEmail] = useState("");
  const [userPass, setPass] = useState("");

  return (
<<<<<<< HEAD
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2">

      <div className="hidden md:flex flex-col justify-center items-center bg-gradient-to-br from-magenta to-chewed-gum text-white p-12">
        <h1 className="text-5xl font-extrabold mb-4 drop-shadow-md">
          Welcome Back!
        </h1>
        <p className="text-xl opacity-90 max-w-sm text-center">
=======
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      <div className="flex flex-col items-center justify-center bg-gradient-to-br from-magenta to-chewed-gum p-12 text-white">
        <h1 className="mb-4 text-center text-5xl font-extrabold drop-shadow-md">
          Welcome Back!
        </h1>
        <p className="max-w-sm text-center text-xl opacity-90">
>>>>>>> 9633da0cc4963a9ee1f2e43bb43491357c2ce191
          Log in to continue your sticker searching!
        </p>
      </div>

<<<<<<< HEAD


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
=======
      <div className="flex flex-col items-center justify-center p-10">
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
            />

            <label className="mb-1 block font-medium text-rose">Password</label>
            <input
              type="password"
              className="mb-6 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 text-lg focus:outline-none focus:ring-2 focus:ring-magenta/50"
              onChange={(e) => setPass(e.target.value)}
            />

            <button className="w-full rounded-lg bg-lavender py-3 font-semibold text-grape-jelly shadow shadow-grape-jelly/40 transition hover:bg-magenta hover:text-white">
>>>>>>> 9633da0cc4963a9ee1f2e43bb43491357c2ce191
              Login
            </button>
          </div>

          <Link
            href="/sign-up"
<<<<<<< HEAD
            className="block mt-4 text-center text-rose hover:text-taffy transition"
=======
            className="mt-5 block text-center text-rose transition hover:text-taffy"
>>>>>>> 9633da0cc4963a9ee1f2e43bb43491357c2ce191
          >
            Don’t have an account? Create one here!
          </Link>
        </div>
      </div>
    </div>
  );
}
