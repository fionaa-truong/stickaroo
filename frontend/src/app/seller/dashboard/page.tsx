"use client";

import { useState } from "react";
import EditProducts from "../../../components/seller/editProducts";
import NewProduct from "../../../components/seller/newProduct";

export default function SellerDashboard() {
  const [selectedAction, setSelectedAction] = useState("edit");

  return (
    <div className="flex flex-col gap-5">
      <h1 className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-cherry-blossom bg-clip-text text-center text-4xl font-extrabold text-transparent">
        Seller Dashboard
      </h1>

      {/* Seller dashboard enables sellers to choose between adding a new product and editing an exisiting product */}
      <div className="flex flex-row items-center justify-center gap-10">
        <label className="flex gap-1 text-lg text-lilac">
          Edit Products
          <input
            type="radio"
            name="choices"
            value="edit"
            checked={selectedAction === "edit"}
            onChange={(e) => setSelectedAction(e.target.value)}
            className="accent-lilac"
          />
        </label>

        <label className="flex gap-1 text-lg text-lilac">
          New Product
          <input
            type="radio"
            name="choices"
            value="add"
            checked={selectedAction === "add"}
            onChange={(e) => setSelectedAction(e.target.value)}
            className="accent-lilac"
          />
        </label>
      </div>

      {/* Edit existing products */}
      {selectedAction === "edit" && <EditProducts />}

      {/* Add a new product */}
      {selectedAction === "add" && <NewProduct />}
    </div>
  );
}
