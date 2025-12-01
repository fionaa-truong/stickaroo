"use client";

import { useState, useMemo, useEffect } from "react";
import DataTable from "../../../components/dataTable";

export default function ViewUser() {
  // set columns for the table to display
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

  // users = list of each user data entry
  const [users, setUsers] = useState([]);

  // fetch data from backend user endpoint
  useEffect(() => {
    async function fetchUsers() {
      try {
        const res = await fetch("http://localhost:5001/api/users");
        const data = await res.json();
        setUsers(data.users);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    }

    fetchUsers();
  }, []);

  // set default states for user type, user ID, and sorting mechanism
  const [selectedUserType, setSelectedUserType] = useState("allTypes");
  const [selectedUserID, setSelectedUserID] = useState("allIDs");
  const [selectedSort, setSelectedSort] = useState("ascID");

  // filter and/or sort based on selections
  const filteredUsers = useMemo(() => {
    let filtered = users;

    if (selectedUserType !== "allTypes") {
      filtered = filtered.filter(
        (user) =>
          user.user_type.toLowerCase() === selectedUserType.toLocaleLowerCase()
      );
    }

    if (selectedUserID !== "allIDs") {
      filtered = filtered.filter(
        (user) => user.user_id.toString() === selectedUserID
      );
    }

    filtered = [...filtered].sort((a, b) => {
      switch (selectedSort) {
        case "ascID":
          return a.user_id - b.user_id;
        case "descID":
          return b.user_id - a.user_id;
        case "fName":
          return a.first_name.localeCompare(b.first_name);
        case "lName":
          return a.last_name.localeCompare(b.last_name);
        case "email":
          return a.email.localeCompare(b.email);
        case "number":
          return a.phone_number.localeCompare(b.phone_number);
        default:
          return 0;
      }
    });

    return filtered;
  }, [users, selectedUserType, selectedUserID, selectedSort]);

  // retrieve user ids
  const userIDs = useMemo(() => {
    const ids = users.map((user) => user.user_id.toString());
    return [...new Set(ids)]; // remove duplicates
  }, [users]);

  return (
    <div className="my-8 flex flex-col gap-10">
      <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
        View Users
      </h1>
      {/* Drop downs for filtering */}
      <div className="flex flex-row justify-center gap-28">
        {/* Filter by user type*/}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">User Type</p>

          {/* Drop down menu to select user types from */}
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

          {/* Drop down menu to select user ID's from */}
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedUserID}
            onChange={(e) => setSelectedUserID(e.target.value)}
          >
            <option value="allIDs">All User IDs</option>
            {/* Dynamically retrieve user ids*/}
            {userIDs.map((id) => (
              <option key={id} value={id}>
                {" "}
                {id}
              </option>
            ))}
          </select>
        </div>

        {/* Sorting patterns */}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">Sort By</p>

          {/* Drop down menu to select sorting pattern */}
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
          >
            <option value="ascID">Ascending ID</option>
            <option value="descID">Descending ID</option>
            <option value="fName">First Name</option>
            <option value="lName">Last Name</option>
            <option value="email">Email</option>
            <option value="number">Phone Number</option>
          </select>
        </div>
      </div>

      {/* If there are valid users after filter, display the table, passing in the respective columns and data to the DataTable component.
          Otherwise, display an error message to inidcate that no valid users were found */}
      {filteredUsers.length > 0 ? (
        <DataTable columns={columns} data={filteredUsers} />
      ) : (
        <div className="mt-40 text-center text-2xl text-red-600">
          No users found matching the selected filters!
        </div>
      )}
    </div>
  );
}
