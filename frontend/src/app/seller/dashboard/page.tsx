"use client";

import { useState } from "react";
import EditProducts from "../../../components/seller/editProducts";
import AddProduct from "../../../components/seller/addProduct";

export default function Dashboard() {
  const [selectedAction, setSelectedAction] = useState("edit");

  return (
    <div className="flex flex-col gap-5">
      {/* TODO: Need to obtain seller name dynamically */}
      <h1 className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-cherry-blossom bg-clip-text text-center text-4xl font-extrabold text-transparent">
        Hi [Seller Name]!
      </h1>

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
          Add Product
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
      {selectedAction === "add" && <AddProduct />}
    </div>
  );
}
