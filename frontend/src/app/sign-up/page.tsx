"use client";

import { useEffect, useState } from "react";
import CustomerNavbar from "../../components/navbars/customerNavbar";
import Link from "next/link";

export default function Signup() {
  // Customer, Seller, Admin
  const [typeUser, setType] = useState("Customer");
  const [userFname, setFName] = useState("");
  const [userLname, setLName] = useState("");
  const [userEmail, setEmail] = useState("");
  const [userPass, setPass] = useState("");
  const [userAddress, setAddress] = useState("");
  const [userPhone, setPhone] = useState("");

  // base template for handling sign ups, doesnt actually work rn lol
  const handleSignup = async () => {
    const formData = new FormData();
    formData.append("first_name", userFname);
    formData.append("last_name", userLname);
    formData.append("email", userEmail);
    formData.append("password", userPass);
    formData.append("address", userAddress);
    formData.append("phone_number", userPhone);
    formData.append("user_type", typeUser);

    try {
      const res = await fetch("http://localhost:5000/users", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      console.log(data);

      if (res.ok) {
        alert("Account created successfully!");
      } else {
        alert("Signup failed: " + data.error);
      }
    } catch (err) {
      console.error(err);
      alert("Signup failed: network error");
    }
  };

  return (
    <div className="flex h-screen flex-col overflow-y-hidden">
      <div className="flex flex-1 flex-col items-center gap-5 p-5">
        <h1 className="animate-gradient my-2 bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text text-center text-4xl font-extrabold text-transparent">
          Register for Stickaroo
        </h1>

        <div className="w-full max-w-screen-md rounded-xl bg-baby-pink p-4 px-16 shadow-md shadow-rose">
          <div className="m-4 flex justify-center gap-10">
            <label className="flex items-center gap-1 text-lg text-taffy">
              Customer
              <input
                className="accent-taffy"
                type="radio"
                name="userSelect"
                value={"Customer"}
                onChange={() => setType("Customer")}
                checked={typeUser === "Customer"}
              ></input>
            </label>

            <label className="flex items-center gap-1 text-lg text-taffy">
              Seller
              <input
                className="accent-taffy"
                type="radio"
                name="userSelect"
                value={"Seller"}
                onChange={() => setType("Seller")}
                checked={typeUser === "Seller"}
              ></input>
            </label>

            <label className="flex items-center gap-1 text-lg text-taffy">
              Admin
              <input
                className="accent-taffy"
                type="radio"
                name="userSelect"
                value={"Admin"}
                onChange={() => setType("Admin")}
                checked={typeUser === "Admin"}
              ></input>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-1 grid grid-cols-1">
              <label className="col-span-1 text-lg text-rose">First Name</label>
              <input
                className="w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-1 text-md opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                type="text"
                name="first-name"
                onChange={(e) => setFName(e.target.value)}
              ></input>
            </div>

            <div className="col-span-1 grid grid-cols-1">
              <label className="col-span-1 text-lg text-rose">Last Name</label>
              <input
                className="w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-1 text-md opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                type="text"
                name="last-name"
                onChange={(e) => setLName(e.target.value)}
              ></input>
            </div>

            <label className="col-span-2 text-lg text-rose">Email</label>
            <input
              className="col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-1 text-md opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              type="email"
              name="email"
              onChange={(e) => setEmail(e.target.value)}
            ></input>

            <label className="col-span-2 text-lg text-rose">Password</label>
            <input
              className="col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-1 text-md opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              type="password"
              name="password"
              onChange={(e) => setPass(e.target.value)}
            ></input>

            <label className="col-span-2 text-lg text-rose">Address</label>
            <input
              className="col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-1 text-md opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              type="text"
              name="address"
              onChange={(e) => setAddress(e.target.value)}
            ></input>

            <label className="col-span-2 text-lg text-rose">Phone Number</label>
            <input
              className="col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-1 text-md opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              type="text"
              name="phone"
              onChange={(e) => setPhone(e.target.value)}
            ></input>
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
