"use client";

import { useState } from "react";
import Image from "next/image";

export default function NewProduct() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [stock, setStock] = useState<number>(1);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const handleCancel = () => {
    setName("");
    setPrice(0);
    setStock(1);
    setImagePreview(null);
  };

  const handleSave = async () => {
    const newProduct = { name, price, stock, imageUrl: imagePreview };

    try {
      const res = await fetch("http://localhost:5001/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProduct),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      console.log("Created product:", data);

      handleCancel();
    } catch (error) {
      console.error("Error creating product: ", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <h1 className="my-5 text-3xl text-magenta">Fill in product details</h1>

      <div className="flex flex-row gap-10">
        {/* Display image/import image */}
        <div className="relative flex h-64 w-64 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-cherry-blossom bg-baby-pink">
          {imagePreview ? (
            <Image
              src={imagePreview}
              alt="Uploaded product"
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
                required
              />
            </label>
          )}
        </div>

        <div className="flex items-center justify-center">
          <form className="flex flex-col items-end gap-5 text-rose">
            <div className="flex flex-row gap-3">
              <label>Name:</label>
              <input
                type="textfield"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-lg border border-cherry-blossom px-2"
                required
              />
            </div>

            <div className="flex flex-row gap-3">
              <label>Unit Price:</label>
              <input
                type="number"
                step="0.01"
                value={price}
                required
                onChange={(e) =>
                  setPrice(
                    e.target.value === "" ? 0 : parseFloat(e.target.value)
                  )
                }
                className="rounded-lg border border-cherry-blossom px-2"
              />
            </div>

            <div className="flex flex-row gap-3">
              <label>Stock:</label>
              <input
                type="number"
                value={stock}
                onChange={(e) =>
                  setStock(e.target.value === "" ? 0 : parseInt(e.target.value))
                }
                className="rounded-lg border border-cherry-blossom px-2"
                required
              />
            </div>

            <div className="mt-3 flex justify-end gap-5">
              <button
                type="button"
                onClick={handleCancel}
                className="rounded-md border border-gray-500 bg-gray-400/80 px-4 py-1 text-sm text-white drop-shadow-md hover:bg-gray-400/60"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleSave}
                className="rounded-md border border-grape-jelly bg-lilac px-4 py-1 text-sm text-white hover:bg-mauve"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
