"use client";
import { useEffect, useState } from "react";

type UserUpdates = {
  user_id: number;
  first_name?: string;
  last_name?: string;
  email?: string;
  password?: string;
  phone_number?: string;
};

type User = {
  user_id: number;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  phone_number?: string;
};

// TODO: autopopulated based on logged in user
export default function Account() {
  const [user, setUser] = useState<User | null>(null);

  const [typeUser, setType] = useState("Customer");
  const [userFname, setFName] = useState("");
  const [userLname, setLName] = useState("");
  const [userEmail, setEmail] = useState("");
  const [userPass, setPass] = useState("");
  const [userAddress, setAddress] = useState("");
  const [userPhone, setPhone] = useState("");

  const handleSaveChanges = async () => {
    const updates: UserUpdates = {
      user_id: user.user_id,
    };

    if (userFname && userFname !== user.first_name)
      updates.first_name = userFname;

    if (userLname && userLname !== user.last_name)
      updates.last_name = userLname;

    if (userEmail && userEmail !== user.email) updates.email = userEmail;

    if (userPass && userPass !== user.password) updates.password = userPass;

    if (userPhone && userPhone !== user.phone_number)
      updates.phone_number = userPhone;

    const updateFields = { ...updates };
    delete updateFields.user_id;

    // if nothing changed, do nothing
    if (Object.keys(updateFields).length === 0) {
      alert("No changes to save.");
      return;
    }

    updates.user_id = user.user_id;

    // const updatedInfo = {
    //   user_id: user.user_id, //pulled from localStorage
    //   first_name: userFname,
    //   last_name: userLname,
    //   email: userEmail,
    //   password: userPass,
    //   phone_number: userPhone,
    // };

    const res = await fetch("http://localhost:5001/update_user", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });

    const data = await res.json();

    if (res.ok) {
      // Merge updates into the user object
      const newUser = { ...user, ...updates };

      localStorage.setItem("user", JSON.stringify(newUser));
      setUser(newUser);
      alert("Saved!");
    } else {
      alert("Failed to update: " + data.error);
    }
  };

  // load logged-in user from lcoal storage
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (!saved) return;

    const u = JSON.parse(saved);
    setUser(u);

    // prefill inputs with user info
    setFName(u.first_name || "");
    setLName(u.last_name || "");
    setEmail(u.email || "");
    setAddress(u.address);
    setPhone(u.phone_number || "");
  }, []);

  return (
    <div className="flex flex-col items-center">
      <h1 className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text text-center text-4xl font-extrabold text-transparent">
        Hi {user ? user.first_name : ""}!
      </h1>

      <div className="grid max-w-screen-lg grid-cols-2 gap-2 px-4">
        <div className="col-span-1 grid grid-cols-1">
          <label className="col-span-1 text-lg text-rose">First Name</label>
          <input
            className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
            type="text"
            name="first-name"
            onChange={(e) => setFName(e.target.value)}
            value={userFname}
          ></input>
        </div>

        <div className="col-span-1 grid grid-cols-1">
          <label className="col-span-1 text-lg text-rose">Last Name</label>
          <input
            className="text-md w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
            type="text"
            name="last-name"
            onChange={(e) => setLName(e.target.value)}
            value={userLname}
          ></input>
        </div>

        <label className="col-span-2 text-lg text-rose">Email</label>
        <input
          className="text-md col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
          type="email"
          name="email"
          onChange={(e) => setEmail(e.target.value)}
          value={userEmail}
        ></input>

        <label className="col-span-2 text-lg text-rose">Password</label>
        <input
          className="text-md col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
          type="password"
          name="password"
          onChange={(e) => setPass(e.target.value)}
          value={userPass}
        ></input>

        <label className="col-span-2 text-lg text-rose">Address</label>
        <input
          className="text-md col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
          type="text"
          name="address"
          onChange={(e) => setAddress(e.target.value)}
          value={userAddress}
        ></input>

        <label className="col-span-2 text-lg text-rose">Phone Number</label>
        <input
          className="text-md col-span-2 w-full rounded-lg border-2 border-taffy bg-yellow-50 px-3 py-2 opacity-70 focus:outline-none focus:ring-2 focus:ring-magenta/50"
          type="text"
          name="phone"
          onChange={(e) => setPhone(e.target.value)}
          value={userPhone}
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
