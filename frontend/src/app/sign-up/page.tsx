"use client";

import { useEffect, useState } from "react";
import CustomerNavbar from "../../components/navbars/customerNavbar";

export default function Signup() {
  // Customer, Seller, Admin
  const [typeUser, setType] = useState("Customer");
  const [userFname, setFName] = useState("");
  const [userLname, setLName] = useState("");
  const [userEmail, setEmail] = useState("");
  const [userPass, setPass] = useState("");
  const [userPhone, setPhone] = useState("");

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex flex-1 flex-col items-center justify-center p-5">
        <h1 className="text-center text-2xl font-medium text-magenta">
          Register for Stickaroo
        </h1>

        <div className="w-full max-w-screen-md rounded-md bg-baby-pink p-6 shadow-md shadow-rose">
          <div className="flex justify-center gap-4">
            <label className="flex items-center gap-1 text-taffy">
              Customer
              <input
                className="accent-taffy"
                type="radio"
                name="userSelect"
                value={"Customer"}
                onChange={() => setType("Customer")}
              ></input>
            </label>

            <label className="flex items-center gap-1 text-taffy">
              Seller
              <input
                className="accent-taffy"
                type="radio"
                name="userSelect"
                value={"Seller"}
                onChange={() => setType("Seller")}
              ></input>
            </label>

            <label className="flex items-center gap-1 text-taffy">
              Admin
              <input
                className="accent-taffy"
                type="radio"
                name="userSelect"
                value={"Admin"}
                onChange={() => setType("Admin")}
              ></input>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="col-span-1 grid grid-cols-1">
              <label className="col-span-1 text-rose">First Name</label>
              <input
                className="rounded-sm border-2 border-taffy bg-yellow-50 opacity-70"
                type="text"
                name="first-name"
              ></input>
            </div>

            <div className="col-span-1 grid grid-cols-1">
              <label className="col-span-1 text-rose">First Name</label>
              <input
                className="rounded-sm border-2 border-taffy bg-yellow-50 opacity-70"
                type="text"
                name="last-name"
              ></input>
            </div>

            <label className="col-span-2 text-rose">Email</label>
            <input
              className="col-span-2 rounded-sm border-2 border-taffy bg-yellow-50 opacity-70"
              type="text"
              name="email"
            ></input>

            <label className="col-span-2 text-rose">Password</label>
            <input
              className="col-span-2 rounded-sm border-2 border-taffy bg-yellow-50 opacity-70"
              type="text"
              name="password"
            ></input>

            <label className="col-span-2 text-rose">Phone Number</label>
            <input
              className="col-span-2 rounded-sm border-2 border-taffy bg-yellow-50 opacity-70"
              type="text"
              name="phone"
            ></input>
          </div>

          <div className="mt-5 flex justify-center">
            <button className="rounded-md bg-lavender p-2 shadow-sm shadow-grape-jelly">
              Create Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
