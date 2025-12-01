"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import DataTable from "../../../../components/dataTable";

export default function ViewOrderItems() {
  // initialize variables
  const params = useParams();
  const searchParams = useSearchParams();
  const router = useRouter();

  const orderNum = params.orderNum;
  const sellerId = searchParams.get("sellerId");

  const columns = ["product_ID", "product_name", "qty"];

  const [orderItems, setOrderItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // set default states for product, seller, and sorting mechanism
  const [selectedProductID, setSelectedProductID] = useState("allProductIDs");
  const [selectedSort, setSelectedSort] = useState("ascProdID");

  // retrieve corresponding backend order items url to the current seller
  useEffect(() => {
    const fetchOrderItems = async () => {
      try {
        setLoading(true); // load while fetching
        setError("");

        const url = `http://localhost:5001/api/orders/${orderNum}/seller/${sellerId}/items`;
        console.log("Fetching order items from:", url);

        // wait for the retrieval of the backend url
        const res = await fetch(url);

        // debug prints for when fetch fails
        if (!res.ok) {
          const errorData = await res.json();
          throw new Error(errorData.error || "Failed to fetch order items");
        }

        const data = await res.json(); // retrieves the data
        console.log("Order items data received:", data);
        setOrderItems(data.order_items); // saves retrieved data from backend in the variable
      } catch (err) {
        setError(err.message || "Failed to load order items");
        console.error("Error fetching order items:", err);
      } finally {
        setLoading(false);
      }
    };

    // only retrieves order items if the order number and seller id are valid (the order exists under the seller)
    // refetches when seller ID or order number changes
    if (orderNum && sellerId) {
      fetchOrderItems();
    } else {
      setError("Missing order number or seller ID");
      setLoading(false);
    }
  }, [orderNum, sellerId]);

  // filter and/or sort based on selections
  const filteredOrderItems = useMemo(() => {
    let filtered = orderItems;

    // filter by specified product ID
    if (selectedProductID !== "allProductIDs") {
      filtered = filtered.filter(
        (item) => item.product_ID.toString() === selectedProductID
      );
    }

    filtered = [...filtered].sort((a, b) => {
      switch (selectedSort) {
        case "ascProdID":
          return a.product_ID - b.product_ID;
        case "descProdID":
          return b.product_ID - a.product_ID;
        case "ascQty":
          return a.qty - b.qty;
        case "descQty":
          return b.qty - a.qty;
        default:
          return 0;
      }
    });

    return filtered;
  }, [orderItems, selectedProductID, selectedSort]);

  // used to display product ids in the table
  const productIDs = useMemo(() => {
    const ids = orderItems.map((item) => item.product_ID);
    return [...new Set(ids)]; // remove duplicates
  }, [orderItems]);

  // loading screen when fetching from backend
  if (loading) {
    return (
      <div className="my-8 flex flex-col gap-10">
        <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
          Order #{orderNum} Items
        </h1>
        <div className="animate-pulse text-center text-2xl text-cherry-blossom">
          Loading order items...
        </div>
      </div>
    );
  }

  // error screen to enable users to view errors in the UI
  if (error) {
    return (
      <div className="my-8 flex flex-col gap-10">
        <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
          Order #{orderNum} Items
        </h1>
        <div className="text-center text-lg text-red-600">{error}</div>
        <div className="flex justify-center">
          {/* Return to previous screen that lists all orders */}
          <button
            onClick={() => router.back()}
            className="flex w-40 items-center justify-center rounded-xl border border-gray-600 bg-gray-300/90 px-4 py-2 text-gray-700 drop-shadow-lg hover:bg-gray-300/60"
          >
            ← Back to Orders
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="my-8 flex flex-col gap-10">
      <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
        Order #{orderNum} Items
      </h1>
      <div className="flex justify-center">
        {/* Return to the parent order screen with all of the sellers orders */}
        <button
          onClick={() => router.back()}
          className="flex w-40 items-center justify-center rounded-xl border border-gray-600 bg-gray-300/90 px-4 py-2 text-gray-700 drop-shadow-lg hover:bg-gray-300/60"
        >
          ← Back to Orders
        </button>
      </div>

      {/* Drop downs for filtering */}
      <div className="flex flex-row justify-center gap-28">
        {/* Filter by product id */}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">Product ID</p>

          {/* Drop down menu to select product id's from */}
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedProductID}
            onChange={(e) => setSelectedProductID(e.target.value)}
          >
            <option value="allProductIDs">All Product IDs</option>
            {/* Dynamically retrieve the product ID's */}
            {productIDs.map((id) => (
              <option key={id} value={id.toString()}>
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
            <option value="ascProdID">Ascending Product ID</option>
            <option value="descProdID">Descending Product ID</option>
            <option value="ascQty">Ascending Quantity</option>
            <option value="descQty">Descending Quantity</option>
          </select>
        </div>
      </div>

      {/* If there are valid order items after filter, display the table, passing in the respective columns and data to the DataTable component.
          Otherwise, display an error message to inidcate that no valid orders were found */}
      {filteredOrderItems.length > 0 ? (
        <DataTable columns={columns} data={filteredOrderItems} />
      ) : (
        <div className="mt-40 text-center text-2xl text-red-600">
          No order items found matching the selected filters!
        </div>
      )}
    </div>
  );
}
