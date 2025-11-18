"use client";

import { useState, useMemo } from "react";
import DataTable from "../../../components/dataTable";

// TODO: LINK WITH ORDER ITEMS!! THEY ARE CURRENTLY NOT IN SYNC
// TODO: filter to just the seller's user

export default function ViewOrders() {
  const columns = ["order_num", "order_date", "total", "status", "customer"];

  // temp hard coded users
  const orders = [
    {
      order_num: 1001,
      order_date: "2025-11-16",
      total: "$156.99",
      status: "delivered",
      customer_id: 3,
      customer_name: "Alice Eve",
    },
    {
      order_num: 1002,
      order_date: "2025-11-16",
      total: "$89.5",
      status: "shipped",
      customer_id: 3,
      customer_name: "Alice Eve",
    },
    {
      order_num: 1003,
      order_date: "2025-09-17",
      total: "$234.75",
      status: "ordered",
      customer_id: 5,
      customer_name: "Diana Prince",
    },
    {
      order_num: 1004,
      order_date: "2025-12-18",
      total: "$67.25",
      status: "delivered",
      customer_id: 7,
      customer_name: "Bruce Wayne",
    },
    {
      order_num: 1005,
      order_date: "2025-10-19",
      total: "$189.99",
      status: "shipped",
      customer_id: 3,
      customer_name: "Alice Eve",
    },
  ];

  // set default states for customer, status, date, and sorting mechanism
  const [selectedCustomer, setSelectedCustomer] = useState("allCustomers");
  const [selectedStatus, setSelectedStatus] = useState("allStatus");
  const [selectedDate, setSelectedDate] = useState("allDates");
  const [selectedSort, setSelectedSort] = useState("ascID");

  // filter and/or sort based on selections
  const filteredOrders = useMemo(() => {
    let filtered = orders;

    if (selectedCustomer !== "allCustomers") {
      filtered = filtered.filter(
        (order) => order.customer_id.toString() === selectedCustomer
      );
    }

    if (selectedStatus !== "allStatus") {
      filtered = filtered.filter(
        (order) => order.status.toLowerCase() === selectedStatus.toLowerCase()
      );
    }

    if (selectedDate !== "allDates") {
      filtered = filtered.filter((order) => order.order_date === selectedDate);
    }

    filtered = [...filtered].sort((a, b) => {
      switch (selectedSort) {
        case "ascOrdNum":
          return a.order_num - b.order_num;
        case "descOrdNum":
          return b.order_num - a.order_num;
        case "ascDate":
          return (
            (new Date(a.order_date)?.getTime() || 0) -
            (new Date(b.order_date)?.getTime() || 0)
          );
        case "descDate":
          return (
            (new Date(b.order_date)?.getTime() || 0) -
            (new Date(a.order_date)?.getTime() || 0)
          );

        case "ascCustomerID":
          return a.customer_id - b.customer_id;
        case "descCustomerID":
          return b.customer_id - a.customer_id;
        case "ascTotal":
          return (
            parseFloat(a.total.replace("$", "")) -
            parseFloat(b.total.replace("$", ""))
          );
        case "descTotal":
          return (
            parseFloat(b.total.replace("$", "")) -
            parseFloat(a.total.replace("$", ""))
          );
        default:
          return 0;
      }
    });

    return filtered;
  }, [orders, selectedCustomer, selectedStatus, selectedDate, selectedSort]);

  const customers = useMemo(() => {
    const customerList = orders.map((order) => ({
      id: order.customer_id,
      name: order.customer_name,
    }));
    return [...new Map(customerList.map((c) => [c.id, c])).values()];
  }, [orders]);

  return (
    <div className="my-8 flex flex-col gap-10">
      <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
        View Orders
      </h1>
      {/* Drop downs for filtering */}
      <div className="flex flex-row justify-center gap-28">
        {/* Filter by customer */}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">Customer</p>

          {/* Drop down menu to select customers from */}
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedCustomer}
            onChange={(e) => setSelectedCustomer(e.target.value)}
          >
            <option value="allCustomers">All Customers</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.id} - {customer.name}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by status */}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">Status</p>

          {/* Drop down menu to select status from */}
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="allStatus">All Status</option>
            <option value="ordered">Ordered</option>
            <option value="shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>

        {/* Filter by date */}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">Date</p>

          {/* Drop down menu to select dates from */}
          <input
            type="date"
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedDate === "allDates" ? "" : selectedDate}
            onChange={(e) => setSelectedDate(e.target.value || "allDates")}
          />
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
            <option value="ascOrdNum">Ascending Order Number</option>
            <option value="descOrdNum">Descending Order Number</option>
            <option value="ascDate">Ascending Date</option>
            <option value="descDate">Descending Date</option>
            <option value="ascCustomerID">Ascending Customer ID</option>
            <option value="descCustomerID">Descending Customer ID</option>
            <option value="ascTotal">Ascending Total</option>
            <option value="descTotal">Descending Total</option>
          </select>
        </div>
      </div>

      {/* If there are valid orders after filter, display the table, passing in the respective columns and data to the DataTable component.
          Otherwise, display an error message to inidcate that no valid orders were found */}
      {filteredOrders.length > 0 ? (
        <DataTable
          columns={columns}
          data={filteredOrders.map((order) => ({
            ...order,
            customer: `${order.customer_id} - ${order.customer_name}`, // map customer column
          }))}
        />
      ) : (
        <div className="mt-40 text-center text-2xl text-red-600">
          No orders found matching the selected filters!
        </div>
      )}
    </div>
  );
}
