"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../../components/AuthContext";
import CustomerNavbar from "../../components/navbars/customerNavbar";
import Link from "next/link";
import { useRouter } from "next/navigation";

// page for sign ups, creating new users
export default function Signup() {
  const router = useRouter();

  // use our global contexts to log in users and keep track of data
  const { login } = useAuth();

  // Customer, Seller, Admin
  const [typeUser, setType] = useState("customer");
  const [userFname, setFName] = useState("");
  const [userLname, setLName] = useState("");
  const [userEmail, setEmail] = useState("");
  const [userPass, setPass] = useState("");
  const [userAddress, setAddress] = useState("");
  const [userPhone, setPhone] = useState("");

  // Connect to backend and take inputs and store it into database
  const handleSignup = async () => {
    try {
      // connect to flask backend API endpoint
      const res = await fetch("http://localhost:5001/users", {
        // post method endpoint to add new user
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // send over json-ified user inputs, to the backend
        body: JSON.stringify({
          first_name: userFname,
          last_name: userLname,
          email: userEmail,
          password: userPass,
          address: userAddress,
          phone_number: userPhone,
          user_type: typeUser,
        }),
      });

      // data to be sent to the backend
      const data = await res.json();

      // check if successful, then take user to account page
      if (res.ok) {
        // stores user data into local Storage
        login(data.user);
        router.push("/account");
        // otherwise failure, and send an error message
      } else {
        alert(data.error || "Signup failed !");
      }

      // debugging purposes
      console.log("Signup response:", data);
    } catch (err) {
      // network/connection error
      console.error("Signup error:", err);
    }
  };

  return (
    <div className="flex h-screen flex-col overflow-y-hidden">
      <div className="flex flex-1 flex-col items-center gap-5 p-5">
        <h1 className="animate-gradient my-2 bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text text-center text-4xl font-extrabold text-transparent">
          Register for Stickaroo
        </h1>

        {/* Container starts */}
        <div className="w-full max-w-screen-md rounded-xl bg-baby-pink p-4 px-16 shadow-md shadow-rose">
          {/* Section for user type */}
          <div className="m-4 flex justify-center gap-10">
            <label className="flex items-center gap-1 text-lg text-taffy">
              Customer
              <input
                className="accent-taffy"
                type="radio"
                name="userSelect"
                value={"customer"}
                onChange={() => setType("customer")}
                checked={typeUser === "customer"}
              />
            </label>

            <label className="flex items-center gap-1 text-lg text-taffy">
              Seller
              <input
                className="accent-taffy"
                type="radio"
                name="userSelect"
                value={"seller"}
                onChange={() => setType("seller")}
                checked={typeUser === "seller"}
              />
            </label>

            <label className="flex items-center gap-1 text-lg text-taffy">
              Admin
              <input
                className="accent-taffy"
                type="radio"
                name="userSelect"
                value={"admin"}
                onChange={() => setType("admin")}
                checked={typeUser === "admin"}
              />
            </label>
          </div>

          {/* User inputs (basically all the attributes for the user table) */}
          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-1 grid grid-cols-1">
              <label className="col-span-1 text-lg text-rose">First Name</label>
              <input
                className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-1 opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                type="text"
                name="first-name"
                onChange={(e) => setFName(e.target.value)}
                required
              />
            </div>

            <div className="col-span-1 grid grid-cols-1">
              <label className="col-span-1 text-lg text-rose">Last Name</label>
              <input
                className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-1 opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                type="text"
                name="last-name"
                onChange={(e) => setLName(e.target.value)}
                required
              />
            </div>

            <label className="col-span-2 text-lg text-rose">Email</label>
            <input
              className="text-md col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-1 opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              type="email"
              name="email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label className="col-span-2 text-lg text-rose">Password</label>
            <input
              className="text-md col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-1 opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              type="password"
              name="password"
              onChange={(e) => setPass(e.target.value)}
              required
            />

            <label className="col-span-2 text-lg text-rose">Address</label>
            <input
              className="text-md col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-1 opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              type="text"
              name="address"
              onChange={(e) => setAddress(e.target.value)}
              required
            />

            <label className="col-span-2 text-lg text-rose">Phone Number</label>
            <input
              className="text-md col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-1 opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              type="text"
              name="phone"
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="mt-5 flex justify-center">
            <button
              className="rounded-lg bg-lavender p-6 py-3 font-semibold text-grape-jelly shadow shadow-grape-jelly/40 transition hover:bg-magenta hover:text-white"
              onClick={handleSignup}
            >
              Create Account
            </button>
          </div>
        </div>

        {/* Let user switch to login page */}
        <Link
          href="/sign-in"
          className="mt-1 text-center text-rose duration-100 ease-in-out hover:text-taffy"
        >
          Have an account already? Sign In Here!
        </Link>
      </div>
    </div>
  );
}
