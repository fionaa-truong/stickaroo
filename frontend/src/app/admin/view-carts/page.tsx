"use client";

import { useState, useMemo } from "react";
import DataTable from "../../../components/dataTable";

// TODO: LINK WITH CART ITEMS!! THEY ARE CURRENTLY NOT IN SYNC
export default function ViewCart() {
  const columns = ["cart_ID", "customer", "total_items"];

  // temp hard coded users
  const carts = [
    {
      cart_ID: 1,
      customer_id: 101,
      customer_name: "Alice Johnson",
      total_items: 3,
    },
    {
      cart_ID: 2,
      customer_id: 102,
      customer_name: "Bob Smith",
      total_items: 5,
    },
    {
      cart_ID: 3,
      customer_id: 103,
      customer_name: "Carol Davis",
      total_items: 2,
    },
    {
      cart_ID: 4,
      customer_id: 101,
      customer_name: "Alice Johnson",
      total_items: 1,
    },
    {
      cart_ID: 5,
      customer_id: 104,
      customer_name: "David Wilson",
      total_items: 7,
    },
  ];

  // set default states for customer, status, date, and sorting mechanism
  const [selectedCart, setSelectedCart] = useState("allCarts");
  const [selectedCustomer, setSelectedCustomer] = useState("allCustomers");
  const [selectedSort, setSelectedSort] = useState("ascID");

  // filter and/or sort based on selections
  const filteredCarts = useMemo(() => {
    let filtered = carts;

    if (selectedCustomer !== "allCustomers") {
      filtered = filtered.filter(
        (cart) => cart.customer_id.toString() === selectedCustomer
      );
    }

    if (selectedCart !== "allCarts") {
      filtered = filtered.filter(
        (cart) => cart.cart_ID.toString() === selectedCart
      );
    }

    if (selectedCustomer !== "allCustomers") {
      filtered = filtered.filter(
        (cart) => cart.customer_id.toString() === selectedCustomer
      );
    }

    filtered = [...filtered].sort((a, b) => {
      switch (selectedSort) {
        case "ascCartID":
          return a.cart_ID - b.cart_ID;
        case "descCartID":
          return b.cart_ID - a.cart_ID;
        case "ascCustomerID":
          return a.customer_id - b.customer_id;
        case "descCustomerID":
          return b.customer_id - a.customer_id;
        case "ascTotalItems":
          return a.total_items - b.total_items;
        case "descTotalItems":
          return b.total_items - a.total_items;
        default:
          return 0;
      }
    });

    return filtered;
  }, [carts, selectedCustomer, selectedCart, selectedSort]);

  const customers = useMemo(() => {
    const customerList = carts.map((cart) => ({
      id: cart.customer_id,
      name: cart.customer_name,
    }));
    return [...new Map(customerList.map((c) => [c.id, c])).values()];
  }, [carts]);

  return (
    <div className="my-8 flex flex-col gap-10">
      <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
        View Carts
      </h1>
      {/* Drop downs for filtering */}
      <div className="flex flex-row justify-center gap-28">
        {/* Filter by cart ID */}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">Cart ID</p>

          {/* Drop down menu to select status from */}
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedCart}
            onChange={(e) => setSelectedCart(e.target.value)}
          >
            <option value="allCarts">All Carts</option>
            {carts.map((cart) => (
              <option key={cart.cart_ID} value={cart.cart_ID}>
                {cart.cart_ID}
              </option>
            ))}
          </select>
        </div>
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

        {/* Sorting patterns */}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">Sort By</p>

          {/* Drop down menu to select sorting pattern */}
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value)}
          >
            <option value="ascCartID">Ascending Cart ID</option>
            <option value="descCartID">Descending Cart ID</option>
            <option value="ascCustomerID">Ascending Customer ID</option>
            <option value="descCustomerID">Descending Customer ID</option>
            <option value="ascTotalItems">Ascending Total Items</option>
            <option value="descTotalItems">Descending Total Items</option>
          </select>
        </div>
      </div>

      {/* If there are valid carts after filter, display the table, passing in the respective columns and data to the DataTable component.
          Otherwise, display an error message to inidcate that no valid orders were found */}
      {filteredCarts.length > 0 ? (
        <DataTable
          columns={columns}
          data={filteredCarts.map((order) => ({
            ...order,
            customer: `${order.customer_id} - ${order.customer_name}`, // map customer column
          }))}
        />
      ) : (
        <div className="mt-40 text-center text-2xl text-red-600">
          No carts found matching the selected filters!
        </div>
      )}
    </div>
  );
}
