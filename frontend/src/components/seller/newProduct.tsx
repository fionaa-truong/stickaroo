"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useAuth } from "../AuthContext";

export default function NewProduct() {
  // initialize states/variables
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [stock, setStock] = useState<number>(1);
  const modalRef = useRef<HTMLDivElement>(null);

  // dynamically retrieve the seller id
  const { user } = useAuth();
  const sellerId = user?.user_id;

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

  // upload images to the database
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    // exits if no file
    if (!file) return;

    // invalid image format
    if (!file.type.startsWith("image/")) {
      setFormErrors((errors) => [
        ...errors,
        "Please upload a valid image file!",
      ]);
      return;
    }

    setSelectedFile(file); // stores the file

    const url = URL.createObjectURL(file);
    setImagePreview(url); // stores the image preview location

    // error message
    setFormErrors((errors) =>
      errors.filter((error) => error !== "Product image is required!")
    );
  };

  // checks for invalid user entries
  const validateForm = () => {
    const errors: string[] = [];

    // invalid entries and corresponding error messages
    if (!name.trim()) errors.push("Product name is required!");
    if (price <= 0) errors.push("Price must be greater than 0!");
    if (stock < 0) errors.push("Stock cannot be negative!");
    if (!selectedFile) errors.push("Product image is required!");

    setFormErrors(errors);
    console.log("Validation errors:", errors);
    console.log("Selected file:", selectedFile);

    return errors.length === 0;
  };

  // clears the form when cancelling
  const handleCancel = () => {
    // restores inital states
    setName("");
    setPrice(0);
    setStock(1);
    setImagePreview(null);
    setSelectedFile(null);
    setFormErrors([]);

    if (imagePreview) URL.revokeObjectURL(imagePreview); // removes the image preview
  };

  // sends information to backend via save button
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    // log errors for debugging
    console.log("Save button clicked!");
    console.log("Selected file:", selectedFile);

    // failed to validate entries
    if (!validateForm()) {
      console.log("Form validation failed");
      return;
    }

    // fialed to validate the file
    if (!selectedFile) {
      console.log("No file found after validation passed!");
      setFormErrors(["File upload error. Please try again"]);
      return;
    }

    // data to send to the backend
    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price.toString());
    formData.append("stock", stock.toString());
    formData.append("sellerId", sellerId.toString());
    formData.append("image", selectedFile);

    // attempt to send new product data to the backend
    try {
      const res = await fetch("http://localhost:5001/api/products", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        console.log("Product created successfully:", data);
        setIsModalOpen(true); // pop up showing success
        setFormErrors([]);
        handleCancel(); // clears the form
      } else {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to create product");
      }
    } catch (error: any) {
      console.error("Error creating product:", error);
      setFormErrors([error.message || "Failed to create new product."]);
    }
  };

  // closes the pop up
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // user not logged in
  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center">
        <h1 className="mt-5 text-2xl text-red-600">
          Please log in to add products!
        </h1>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <h1 className="my-5 text-3xl text-magenta">Fill in product details</h1>

      {/* Use a form to store product details */}
      <form onSubmit={handleSave} className="flex flex-row gap-10">
        {/* Display/import image image */}
        <div className="flex flex-col items-center gap-3">
          <div className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-cherry-blossom bg-baby-pink">
            {imagePreview ? (
              <Image
                src={imagePreview}
                alt="Upload product"
                fill
                className="object-contain p-2"
              />
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center gap-5 text-center text-xl text-magenta">
                Import file
                <Image
                  src="/icons/upload.svg"
                  alt="Upload Icon"
                  width={40}
                  height={40}
                />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </label>
            )}
          </div>

          {/* missing image */}
          {formErrors.includes("Product image is required!") && (
            <p className="text-sm text-red-600">Product image is required!</p>
          )}
        </div>

        {/* product information fields to fill out */}
        <div className="flex flex-col items-end justify-center gap-5 text-rose">
          <div className="flex flex-row gap-3">
            <label>Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                // Remove name error when user starts typing
                if (e.target.value.trim()) {
                  setFormErrors((errors) =>
                    errors.filter(
                      (error) => error !== "Product name is required!"
                    )
                  );
                }
              }}
              className="rounded-lg border border-cherry-blossom px-2"
            />
          </div>

          <div className="flex flex-row gap-3">
            <label>Unit Price:</label>
            <input
              type="number"
              step="0.01" // increment by 0.01
              min="0.01" // minimum value is 0.01
              value={price}
              onChange={(e) => {
                const value = e.target.value;
                const newPrice = value === "" ? 0 : parseFloat(value);
                setPrice(newPrice);

                setFormErrors((errors) => {
                  const updated = errors.filter(
                    (err) => err !== "Price must be greater than 0!"
                  );

                  if (newPrice === 0)
                    updated.push("Price must be greater than 0!");

                  return updated;
                });
              }}
              className="rounded-lg border border-cherry-blossom px-2"
            />
          </div>

          <div className="flex flex-row gap-3">
            <label>Stock:</label>
            <input
              type="number"
              min="0"
              value={stock}
              onChange={(e) => {
                const value = e.target.value;
                const newStock = value === "" ? 0 : parseInt(value);
                setStock(newStock);

                setFormErrors((errors) => {
                  const updated = errors.filter(
                    (err) => err !== "Stock must be greater than 0!"
                  );

                  if (newStock === 0)
                    updated.push("Stock must be greater than 0!");

                  return updated;
                });
              }}
              className="rounded-lg border border-cherry-blossom px-2"
            />
          </div>

          {/* Buttons to save or cancel entered data */}
          <div className="mt-3 flex justify-end gap-5">
            <button
              type="button"
              onClick={handleCancel}
              className="rounded-md border border-gray-500 bg-gray-400/80 px-4 py-1 text-sm text-white drop-shadow-md hover:bg-gray-400/60"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-md border border-grape-jelly bg-lilac px-4 py-1 text-sm text-white hover:bg-mauve"
            >
              Save
            </button>
          </div>
        </div>
      </form>

      {/* missing fields */}
      {formErrors.length > 0 &&
        formErrors.filter((error) => error !== "Product image is required!")
          .length > 0 && (
          <div className="mb-3 mt-5 rounded-lg bg-red-100 px-5 py-3 text-red-600">
            <div className="space-y-1">
              {formErrors
                .filter((error) => error !== "Product image is required!")
                .map((error, index) => (
                  <p key={index}>{error}</p>
                ))}
            </div>
          </div>
        )}

      {/* success pop up */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div
            ref={modalRef}
            className="relative flex w-96 items-center justify-center rounded-xl bg-baby-pink p-6 text-xl text-mauve shadow-xl"
          >
            <button
              onClick={closeModal}
              className="absolute right-2 top-1 text-sm text-black/50 hover:scale-110"
            >
              &#x2715;
            </button>
            New product successfully added!
          </div>
        </div>
      )}
    </div>
  );
}
