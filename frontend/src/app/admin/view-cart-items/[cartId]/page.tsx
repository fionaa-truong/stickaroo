"use client";

import { useState, useMemo, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import DataTable from "../../../../components/dataTable";

export default function ViewCartItems() {
  const router = useRouter();
  const params = useParams();
  const cart_id = params.cartId;
  const columns = ["product_id", "seller_id", "seller", "quantity"];

  // list of cart_items that exist in backend
  const [cart_items, setCartItems] = useState([]);

  // connects to backend to retrieve specific cart items
  useEffect(() => {
    async function fetchItems() {
      try {
        // retireve from cart-item endpoint
        const res = await fetch(
          `http://localhost:5001/api/cart-items/${cart_id}`
        );
        const data = await res.json();
        setCartItems(data.cart_items);
      } catch (err) {
        console.error("Error fetching cart_items:", err);
      }
    }

    fetchItems();
  }, [cart_id]);

  // set default states for product, seller, and sorting mechanism
  const [selectedProductID, setSelectedProductID] = useState("allProductIDs");
  const [selectedSeller, setSelectedSeller] = useState("allSellers");
  const [selectedSort, setSelectedSort] = useState("ascProdID");

  // filter and/or sort based on selections
  const filteredCartItems = useMemo(() => {
    let filtered = cart_items;

    if (selectedProductID !== "allProductIDs") {
      filtered = filtered.filter(
        (item) => item.product_id.toString() === selectedProductID
      );
    }

    if (selectedSeller !== "allSellers") {
      filtered = filtered.filter(
        (item) => item.seller_id.toString() === selectedSeller
      );
    }

    filtered = [...filtered].sort((a, b) => {
      switch (selectedSort) {
        case "ascProdID":
          return a.product_id - b.product_id;
        case "descProdID":
          return b.product_id - a.product_id;
        case "descSellerID":
          return a.seller.localeCompare(b.seller);
        case "ascSellerID":
          return b.seller.localeCompare(a.seller);
        case "ascquantity":
          return a.quantity - b.quantity;
        case "descquantity":
          return b.quantity - a.quantity;
        default:
          return 0;
      }
    });

    return filtered;
  }, [cart_items, selectedProductID, selectedSeller, selectedSort]);

  const productIDs = useMemo(() => {
    const ids = cart_items.map((item) => item.product_id);
    return [...new Set(ids)]; // remove duplicates
  }, [cart_items]);

  const sellers = useMemo(() => {
    const sellerList = cart_items.map((item) => ({
      seller_id: item.seller_id,
      seller: item.seller,
    }));
    return [...new Map(sellerList.map((s) => [s.seller_id, s])).values()];
  }, [cart_items]);

  if (cart_items.length === 0) {
    return (
      <div className="my-8 flex flex-col gap-10">
        <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
          View Cart Items
        </h1>

        <div className="flex justify-center">
          <button
            onClick={() => router.back()}
            className="flex w-40 items-center justify-center rounded-xl border border-gray-600 bg-gray-300/90 px-4 py-2 text-gray-700 drop-shadow-lg hover:bg-gray-300/60"
          >
            ← Back to Carts
          </button>
        </div>

        <div className="mt-40 text-center text-2xl text-red-600">
          No cart items found in this cart!
        </div>
      </div>
    );
  }

  return (
    <div className="my-8 flex flex-col gap-10">
      <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
        View Cart Items
      </h1>

      <div className="flex justify-center">
        {/* Return to the parent order screen with all of the all carts */}
        <button
          onClick={() => router.back()}
          className="flex w-40 items-center justify-center rounded-xl border border-gray-600 bg-gray-300/90 px-4 py-2 text-gray-700 drop-shadow-lg hover:bg-gray-300/60"
        >
          ← Back to Carts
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
            {productIDs.map((id) => (
              <option key={id} value={id.toString()}>
                {id}
              </option>
            ))}
          </select>
        </div>

        {/* Filter by sellers */}
        <div className="flex flex-col gap-2">
          <p className="text-lg font-semibold text-magenta">Seller</p>
          <select
            className="rounded-lg border border-grape-jelly bg-lavender px-3 py-2 text-grape-jelly drop-shadow-md"
            value={selectedSeller}
            onChange={(e) => setSelectedSeller(e.target.value)}
          >
            <option value="allSellers">All Sellers</option>
            {sellers.map((seller) => (
              <option
                key={seller.seller_id}
                value={seller.seller_id.toString()}
              >
                {seller.seller_id} - {seller.seller}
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
            <option value="ascSellerID">Ascending Seller ID</option>
            <option value="descSellerID">Descending Seller ID</option>
            <option value="ascquantity">Ascending Quantity</option>
            <option value="descquantity">Descending Quantity</option>
          </select>
        </div>
      </div>

      {/* If there are valid cart items after filter, display the table, passing in the respective columns and data to the DataTable component.
          Otherwise, display an error message to inidcate that no valid orders were found */}
      {filteredCartItems.length > 0 ? (
        <DataTable
          columns={columns}
          data={filteredCartItems.map((item) => ({
            ...item,
            seller: `${item.seller_id} - ${item.seller}`,
          }))}
        />
      ) : (
        <div className="mt-40 text-center text-2xl text-red-600">
          No cart items found matching the selected filters!
        </div>
      )}
    </div>
  );
}
