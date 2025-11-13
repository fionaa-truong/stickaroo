"use client";

import { useState } from "react";
import DataTable from "../../../components/dataTable";

export default function ViewUser() {
  const columns = [
    "user_type",
    "user_id",
    "first_name",
    "last_name",
    "phone_number",
    "address",
    "email",
    "password",
  ];

  // temp hard coded users
  const users = [
    {
      user_type: "Admin",
      user_id: 1,
      first_name: "Bob",
      last_name: "Billy",
      phone_number: "1234567890",
      address: "123 fake st",
      email: "bbob@example.com",
      password: "abc123",
    },
    {
      user_type: "Seller",
      user_id: 2,
      first_name: "Joe",
      last_name: "Smith",
      phone_number: "9876543210",
      address: "123 faker st",
      email: "jsmith@example.com",
      password: "abc1!",
    },
    {
      user_type: "Customer",
      user_id: 3,
      first_name: "Alice",
      last_name: "Eve",
      phone_number: "7890654321",
      address: "123 fakest st",
      email: "Aeve@example.com",
      password: "xyz987",
    },
  ];

  const [selectedUserType, setSelectedUserType] = useState("");
  return (
    <div className="my-8 flex flex-col gap-10">
      <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
        View Users
      </h1>
      {/* Drop downs for filtering */}
      <div className="flex flex-row justify-center gap-20">
        {/* Filter by user type*/}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">User Type</p>
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedUserType}
            onChange={(e) => setSelectedUserType(e.target.value)}
          >
            <option value="allTypes">All User Types</option>
            <option value="customer">Customer</option>
            <option value="seller">Seller</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        {/* Filter by user ID */}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">User ID</p>
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedUserType}
            onChange={(e) => setSelectedUserType(e.target.value)}
          >
            <option value="allID">All User IDs</option>
            {/* Dynamically retrieve user ids*/}
            <option value="123">123</option>
          </select>
        </div>

        {/* Sorting patterns */}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">Sort By</p>
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedUserType}
            onChange={(e) => setSelectedUserType(e.target.value)}
          >
            <option value="ascendingID">Ascending ID</option>
            <option value="descendingID">Descending ID</option>
            <option value="firstName">First Name</option>
            <option value="lastName">Last Name</option>
            <option value="email">Email</option>
            <option value="number">Phone Number</option>
          </select>
        </div>
      </div>

      <DataTable columns={columns} data={users} />
    </div>
  );
}
