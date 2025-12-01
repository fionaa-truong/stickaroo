"use client";

import { useState, useMemo, useEffect } from "react";
import DataTable from "../../../components/dataTable";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../components/AuthContext";

export default function ViewOrders() {
  // initialize variables
  const columns = [
    "order_num",
    "order_date",
    "total",
    "status",
    "customer",
    "details",
  ];
  const router = useRouter();
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // set default states for customer, status, date, and sorting mechanism
  const [selectedCustomer, setSelectedCustomer] = useState("allCustomers");
  const [selectedStatus, setSelectedStatus] = useState("allStatus");
  const [selectedDate, setSelectedDate] = useState("allDates");
  const [selectedSort, setSelectedSort] = useState("ascID");

  // dynamically retrieve the seller id
  const sellerId = user?.user_id;

  // retrieves orders from the backend
  // refetch when seller id changes
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        if (!sellerId) return; // early return if not seller

        setLoading(true);
        setError("");

        // retrieve corresponding backend order url to the current seller
        const url = `http://localhost:5001/api/orders/seller/${sellerId}`;
        console.log("Fetching from URL:", url);

        // wait for the retrieval of the backend url
        const res = await fetch(url);

        // debug prints for when fetch fails
        if (!res.ok) {
          let errMessage = `HTTP error! status: ${res.status}`;

          try {
            const errData = await res.json();
            errMessage = errData.error || errMessage;
            console.log("Error response data:", errData);
          } catch (parseErr) {
            console.log("Could not parse error response:", parseErr);
          }

          throw new Error(errMessage);
        }

        const data = await res.json();
        console.log("Success! Data received:", data);

        // saves retrieve data from backend in the variable
        setOrders(data.orders || []);
      } catch (err) {
        setError("Failed to load orders!");
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [sellerId]);

  // redirects to the respective order item
  const handleViewOrderItems = (orderNum: number) => {
    router.push(`/seller/view-order-items/${orderNum}?sellerId=${sellerId}`);
  };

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

  // updates an orders status and ensures that the backend reflects the change
  const updateOrderStatus = async (orderNum: number, newStatus: string) => {
    try {
      const res = await fetch(
        `http://localhost:5001/api/orders/${orderNum}/status`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: newStatus }),
        }
      );

      // error message if status update failed
      if (!res.ok) throw new Error("Failed to update");

      // updates the previous status to the new status
      setOrders((prev) =>
        prev.map((order) =>
          order.order_num === orderNum ? { ...order, status: newStatus } : order
        )
      );
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  // used when displaying customer information
  const customers = useMemo(() => {
    const customerList = orders.map((order) => ({
      id: order.customer_id,
      name: order.customer_name,
    }));
    return [...new Map(customerList.map((c) => [c.id, c])).values()];
  }, [orders]);

  // loading screen when fetching from backend
  if (loading) {
    return (
      <div className="my-8 flex flex-col gap-10">
        <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
          View Orders
        </h1>
        <p className="animate-pulse text-center text-2xl text-cherry-blossom">
          Loading your orders ...
        </p>
      </div>
    );
  }

  // error screen to enable users to view errors in the UI
  if (error) {
    return (
      <div className="my-8 flex flex-col gap-10">
        <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
          View Orders
        </h1>
        <p className="text-center text-2xl text-red-600">{error}</p>
      </div>
    );
  }

  // user is not logged in
  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center">
        <h1 className="mt-5 text-2xl text-red-600">
          Please log in to view your orders!
        </h1>
      </div>
    );
  }

  // checks if there are orders to display
  if (orders.length <= 0) {
    return (
      <div className="my-8 flex flex-col gap-10">
        <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
          View Orders
        </h1>
        <p className="text-center text-2xl text-taffy">
          No order history found for Seller ID: {sellerId}
        </p>
      </div>
    );
  }

  return (
    <div className="my-8 flex flex-col gap-10">
      <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
        View Orders
      </h1>
      {/* Only display orders for the current seller */}
      <div className="text-center text-2xl text-taffy">
        Showing orders for Seller ID: {sellerId}
      </div>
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
            // each order's status can be updated independently
            status: (
              <select
                value={order.status}
                onChange={(e) =>
                  updateOrderStatus(order.order_num, e.target.value)
                }
                className="rounded-xl border border-grape-jelly bg-lavender px-2 py-1 text-sm text-grape-jelly"
              >
                <option value="ordered">Ordered</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
              </select>
            ),

            total: `$${order.total.toFixed(2)}`,
            // redirect to the corresponding order items
            details: (
              <button
                onClick={() => handleViewOrderItems(order.order_num)}
                className="gap-1 rounded-md bg-lilac/60 px-3 py-1 text-sm text-white hover:bg-lilac/20"
              >
                View Items
                <span>→</span>
              </button>
            ),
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
