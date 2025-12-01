"use client";

import Image from "next/image";
import StickerCard from "../stickerCard";
import { useEffect, useRef, useState } from "react";

type sellerStickerInfoProps = {
  productId: number;
  productName: string;
  price: number;
  stock: number;
  imageUrl: string;
  sellerId: number;
  onEdit?: (name: string, price: number, stock: number) => void;
  onDelete?: (productId: number) => void;
};

export default function SellerStickerInfo({
  productId,
  productName,
  price,
  stock,
  imageUrl,
  sellerId,
  onEdit,
  onDelete,
}: sellerStickerInfoProps) {
  // initialize variables
  const modalRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editedName, setEditedName] = useState(productName);
  const [editedPrice, setEditedPrice] = useState(price);
  const [editedStock, setEditedStock] = useState(stock);
  const [isDeleting, setIsDeleting] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);

  // form is reset to initial state if its closed without saving
  useEffect(() => {
    if (isModalOpen) {
      setEditedName(productName);
      setEditedPrice(price);
      setEditedStock(stock);
      setFormErrors([]);
    }
  }, [isModalOpen, productName, price, stock]);

  // handles mouse clicks outside of the pop out by closing the pop up
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setIsModalOpen(false);
      }
    };

    if (isModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isModalOpen]);

  // checks for invalid user entries
  const validateForm = () => {
    const errors: string[] = [];

    // invalid entries and corresponding error messages
    if (!editedName.trim()) errors.push("Product name is required!");
    if (editedPrice <= 0) errors.push("Price must be greater than 0!");
    if (editedStock < 0) errors.push("Stock cannot be negative!");

    setFormErrors(errors);
    console.log("Validation errors:", errors);

    return errors.length === 0;
  };

  const handleSave = () => {
    // validates the form
    if (!validateForm()) {
      return;
    }

    // makes any modifications
    if (onEdit) {
      onEdit(editedName, editedPrice, editedStock);
    }

    // closes the pop up
    setIsModalOpen(false);
  };

  const handleDelete = async () => {
    // confirmation that user wants to delete the product
    if (
      !window.confirm(
        `Are you sure you want to delete "${productName}"? This action cannot be undone.`
      )
    ) {
      return;
    }

    setIsDeleting(true);

    // connect to the backend to delete the product
    try {
      const res = await fetch(
        `http://localhost:5001/api/products/${productId}`,
        {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sellerId: sellerId }),
        }
      );

      // error connecting to backend
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to delete product");
      }

      const result = await res.json();
      console.log("Product deleted successfully:", result);

      // deletes the product
      if (onDelete) {
        onDelete(productId);
      }

      setIsModalOpen(false);
    } catch (error: any) {
      console.error("Error deleting product:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  // errors are removed once there is valid input
  const clearError = (field: string) => {
    setFormErrors((errors) => errors.filter((error) => !error.includes(field)));
  };

  return (
    <>
      <div className="flex flex-col gap-2">
        {/* Display product details with an edit icon on the image */}
        <div className="relative w-fit">
          <StickerCard stickerName={productName} stickerUrl={imageUrl} />
          <Image
            src="/icons/edit.svg"
            alt="Edit icon"
            width={20}
            height={20}
            className="absolute right-2 top-2 cursor-pointer transition hover:scale-110"
            // opens the pop up to edit product details
            onClick={() => setIsModalOpen(true)}
          />
        </div>

        <div className="flex flex-row justify-between px-2">
          <div className="flex flex-col">
            <p className="text-lg font-bold text-rose">{productName}</p>
            <p className="text-taffy">Unit Price: ${price.toFixed(2)}</p>
            <p className="text-taffy">Stock: {stock}</p>
          </div>
        </div>
      </div>

      {/* Display pop up */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div
            ref={modalRef}
            className="flex w-[500px] gap-5 rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-center">
              {/* Display image, which cannot be changed */}
              <img
                src={imageUrl}
                alt="Sticker preview"
                width={200}
                height={200}
                className="pointer-events-none rounded-lg"
              />
            </div>

            {/* Editable product fields with error checking */}
            <div className="flex w-full flex-col gap-3">
              <h2 className="text-2xl font-semibold text-magenta">
                Edit Product
              </h2>

              <label className="flex flex-col text-cherry-blossom">
                Name
                <input
                  value={editedName}
                  onChange={(e) => {
                    setEditedName(e.target.value);
                    clearError("name");
                  }}
                  className={`rounded-md border px-2 py-1 ${
                    formErrors.some((error) => error.includes("name"))
                      ? "border-red-500"
                      : "border-lilac"
                  }`}
                  placeholder="Enter product name"
                />
                {formErrors.some((error) => error.includes("name")) && (
                  <span className="mt-1 text-sm text-red-500">
                    Product name is required
                  </span>
                )}
              </label>

              <label className="flex flex-col text-cherry-blossom">
                Price
                <input
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={editedPrice}
                  onChange={(e) => {
                    const value =
                      e.target.value === "" ? 0 : parseFloat(e.target.value);
                    setEditedPrice(value);
                    clearError("Price");
                  }}
                  className={`rounded-md border px-2 py-1 ${
                    formErrors.some((error) => error.includes("Price"))
                      ? "border-red-500"
                      : "border-lilac"
                  }`}
                  placeholder="0.00"
                />
                {formErrors.some((error) => error.includes("Price")) && (
                  <span className="mt-1 text-sm text-red-500">
                    Price must be greater than 0
                  </span>
                )}
              </label>

              <label className="flex flex-col text-cherry-blossom">
                Stock
                <input
                  type="number"
                  min="0"
                  value={editedStock}
                  onChange={(e) => {
                    const value =
                      e.target.value === "" ? 0 : parseInt(e.target.value);
                    setEditedStock(value);
                    clearError("Stock");
                  }}
                  className={`rounded-md border px-2 py-1 ${
                    formErrors.some((error) => error.includes("Stock"))
                      ? "border-red-500"
                      : "border-lilac"
                  }`}
                  placeholder="0"
                />
                {formErrors.some((error) => error.includes("Stock")) && (
                  <span className="mt-1 text-sm text-red-500">
                    Stock cannot be negative
                  </span>
                )}
              </label>

              <div className="mt-3 flex justify-between">
                {/* Delete button */}
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className={`rounded-md px-4 py-1 text-sm text-white drop-shadow-md ${
                    isDeleting
                      ? "cursor-not-allowed bg-gray-400"
                      : "bg-red-500 hover:bg-red-600"
                  }`}
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </button>

                {/* Cancel button */}
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="rounded-md bg-gray-300 px-4 py-1 text-sm text-black drop-shadow-md hover:bg-gray-300/60"
                  >
                    Cancel
                  </button>

                  {/* Save button */}
                  <button
                    onClick={handleSave}
                    className="rounded-md bg-lilac px-4 py-1 text-sm text-white drop-shadow-md hover:bg-lilac/70"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
