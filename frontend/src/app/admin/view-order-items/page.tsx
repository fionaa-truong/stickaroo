"use client";

import { useState, useMemo } from "react";
import DataTable from "../../../components/dataTable";

export default function ViewOrderItems() {
  const columns = ["product_ID", "seller_id", "seller", "item_price", "qty"];

  // temp hard coded users
  const order_items = [
    {
      product_ID: 101,
      seller_id: 1,
      seller: "TechStore",
      item_price: 999.99,
      qty: 1,
    },
    {
      product_ID: 102,
      seller_id: 1,
      seller: "TechStore",
      item_price: 29.99,
      qty: 2,
    },
    {
      product_ID: 201,
      seller_id: 2,
      seller: "MobileHub",
      item_price: 699.99,
      qty: 1,
    },
    {
      product_ID: 301,
      seller_id: 3,
      seller: "AudioWorld",
      item_price: 149.99,
      qty: 3,
    },
    {
      product_ID: 401,
      seller_id: 1,
      seller: "TechStore",
      item_price: 449.99,
      qty: 2,
    },
  ];

  // set default states for product, seller, and sorting mechanism
  const [selectedProductID, setSelectedProductID] = useState("allProductIDs");
  const [selectedSeller, setSelectedSeller] = useState("allSellers");
  const [selectedSort, setSelectedSort] = useState("ascProdID");

  // filter and/or sort based on selections
  const filteredOrderItems = useMemo(() => {
    let filtered = order_items;

    if (selectedProductID !== "allProductIDs") {
      filtered = filtered.filter(
        (item) => item.product_ID.toString() === selectedProductID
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
          return a.product_ID - b.product_ID;
        case "descProdID":
          return b.product_ID - a.product_ID;
        case "descSellerID":
          return a.seller.localeCompare(b.seller);
        case "ascSellerID":
          return b.seller.localeCompare(a.seller);
        case "ascItemPrice":
          return a.item_price - b.item_price;
        case "descItemPrice":
          return b.item_price - a.item_price;
        case "ascQty":
          return a.qty - b.qty;
        case "descQty":
          return b.qty - a.qty;
        default:
          return 0;
      }
    });

    return filtered;
  }, [order_items, selectedProductID, selectedSeller, selectedSort]);

  const productIDs = useMemo(() => {
    const ids = order_items.map((item) => item.product_ID);
    return [...new Set(ids)]; // remove duplicates
  }, [order_items]);

  const sellers = useMemo(() => {
    const sellerList = order_items.map((item) => ({
      seller_id: item.seller_id,
      seller: item.seller,
    }));
    return [...new Map(sellerList.map((s) => [s.seller_id, s])).values()];
  }, [order_items]);

  return (
    <div className="my-8 flex flex-col gap-10">
      <h1 className="text-center text-3xl font-bold tracking-wider text-magenta">
        View Order Items
      </h1>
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
            <option value="ascItemPrice">Ascending Item Price</option>
            <option value="descItemPrice">Descending Item Price</option>
            <option value="ascQty">Ascending Quantity</option>
            <option value="descQty">Descending Quantity</option>
          </select>
        </div>
      </div>

      {/* If there are valid order items after filter, display the table, passing in the respective columns and data to the DataTable component.
          Otherwise, display an error message to inidcate that no valid orders were found */}
      {filteredOrderItems.length > 0 ? (
        <DataTable
          columns={columns}
          data={filteredOrderItems.map((item) => ({
            ...item,
            seller: `${item.seller_id} - ${item.seller}`,
          }))}
        />
      ) : (
        <div className="mt-40 text-center text-2xl text-red-600">
          No order items found matching the selected filters!
        </div>
      )}
    </div>
  );
}
