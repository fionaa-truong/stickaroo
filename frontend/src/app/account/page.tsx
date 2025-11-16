"use client";
import { useEffect, useState } from "react";

export default function Account() {
  const [user, setUser] = useState<any>(null);

  const [typeUser, setType] = useState("Customer");
  const [userFname, setFName] = useState("");
  const [userLname, setLName] = useState("");
  const [userEmail, setEmail] = useState("");
  const [userPass, setPass] = useState("");
  const [userAddress, setAddress] = useState("");
  const [userPhone, setPhone] = useState("");

  const handleSaveChanges = async () => {}

  useEffect(() => {
    const saved = localStorage.getItem("stickarooUser");
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  return (
    <div className="flex flex-col items-center">
      <h1 className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text text-center text-4xl font-extrabold text-transparent">
        Hi {user ? user.first_name : ""}!
      </h1>

      <div className="grid grid-cols-2 gap-2 px-4 max-w-screen-lg">
            <div className="col-span-1 grid grid-cols-1">
              <label className="col-span-1 text-lg text-rose">First Name</label>
              <input
                className="w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 text-md opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                type="text"
                name="first-name"
                onChange={(e) => setFName(e.target.value)}
              ></input>
            </div>

            <div className="col-span-1 grid grid-cols-1">
              <label className="col-span-1 text-lg text-rose">Last Name</label>
              <input
                className="w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 text-md opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
                type="text"
                name="last-name"
                onChange={(e) => setLName(e.target.value)}
              ></input>
            </div>

            <label className="col-span-2 text-lg text-rose">Email</label>
            <input
              className="col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 text-md opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              type="email"
              name="email"
              onChange={(e) => setEmail(e.target.value)}
            ></input>

            <label className="col-span-2 text-lg text-rose">Password</label>
            <input
              className="col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 text-md opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              type="password"
              name="password"
              onChange={(e) => setPass(e.target.value)}
            ></input>

            <label className="col-span-2 text-lg text-rose">Address</label>
            <input
              className="col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 text-md opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              type="text"
              name="address"
              onChange={(e) => setAddress(e.target.value)}
            ></input>

            <label className="col-span-2 text-lg text-rose">Phone Number</label>
            <input
              className="col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 text-md opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
              type="text"
              name="phone"
              onChange={(e) => setPhone(e.target.value)}
            ></input>
          </div>

          <div className="mt-5 flex justify-center">
            <button
              className="rounded-lg bg-lavender p-6 py-3 font-semibold text-grape-jelly shadow shadow-grape-jelly/40 transition hover:bg-magenta hover:text-white"
              onClick={handleSaveChanges}
            >
              Save
            </button>
          </div>
        </div>
  );
}
