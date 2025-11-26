"use client";

import { useState, useContext } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "../../components/AuthContext";

// page used for logins, validate existing user
export default function SignIn() {
  // only take in email and password to validate user logins
  const [userEmail, setEmail] = useState("");
  const [userPass, setPass] = useState("");

  const router = useRouter();

  // use our contexts to handle logins and keep track of user across all pages
  const { user, login, logout } = useAuth();

  // handles when user attempts to login
  const handleLogin = async () => {
    try {
      // fetch backend endpoint
      const res = await fetch("http://localhost:5001/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: userEmail, password: userPass }),
      });

      // get data from backend
      const data = await res.json();

      // error checking
      if (!res.ok) {
        alert(data.error || "Login failed");
        return;
      }

      // store user data into local Storage
      login(data.user);

      // store user info
      //localStorage.setItem("user", JSON.stringify(data.user));

      // if successful, direct user to account page
      router.push("/account");
    } catch (err) {
      console.error("Login error:", err);
      alert("Unable to login :(");
    }
  };

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-2">
      {/* Left side */}
      <div className="animate-gradient flex flex-col items-center justify-center bg-gradient-to-br from-taffy to-baby-pink p-12 text-white">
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

      {/* Right Side */}
      <div className="z-10 flex flex-col items-center justify-center bg-warm-white p-10">
        <div className="w-full max-w-md">
          <h2 className="mb-6 bg-gradient-to-r from-magenta to-chewed-gum bg-clip-text text-center text-4xl font-extrabold text-transparent">
            Login
          </h2>

          {/* User inputs */}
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

            <button
              className="w-full rounded-lg bg-lavender py-3 font-semibold text-grape-jelly shadow shadow-grape-jelly/40 transition hover:bg-magenta hover:text-white"
              onClick={handleLogin}
            >
              Login
            </button>
          </div>

          {/* Allow users to switch over to signup page to create a new account */}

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
