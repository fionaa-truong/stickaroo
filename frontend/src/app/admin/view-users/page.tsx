"use client";

import { useState, useMemo } from "react";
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

  // set default states for user type, user ID, and sorting mechanism
  const [selectedUserType, setSelectedUserType] = useState("allTypes");
  const [selectedUserID, setSelectedUserID] = useState("allIDs");
  const [selectedSort, setSelectedSort] = useState("ascendingID");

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
        case "ascendingID":
          return a.user_id - b.user_id;
        case "descendingID":
          return b.user_id - a.user_id;
        case "firstName":
          return a.first_name.localeCompare(b.first_name);
        case "lastName":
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
            <option value="ascendingID">Ascending ID</option>
            <option value="descendingID">Descending ID</option>
            <option value="firstName">First Name</option>
            <option value="lastName">Last Name</option>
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
