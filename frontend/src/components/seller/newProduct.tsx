// references: https://dev.to/calebcadainoo/building-an-image-previewer-for-your-react-typescript-form-a-step-by-step-guide-40mh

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

  const handleSave = () => {
    const product = { name, price, stock, imagePreview };
    console.log("Saving product:", product);

    // TODO: CONNECT BACKEND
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
                className="rounded-lg border border-cherry-blossom px-2"
              />
            </div>

            <div className="flex flex-row gap-3">
              <label>Unit Price:</label>
              <input
                type="number"
                className="rounded-lg border border-cherry-blossom px-2"
                defaultValue={0.0}
              />
            </div>

            <div className="flex flex-row gap-3">
              <label>Stock:</label>
              <input
                type="number"
                className="rounded-lg border border-cherry-blossom px-2"
                defaultValue={1}
              />
            </div>

            <div className="mt-3 flex justify-end gap-5">
              <button
                onClick={handleCancel}
                className="rounded-md border border-gray-500 bg-gray-400/80 px-4 py-1 text-sm text-white drop-shadow-md hover:bg-gray-400/60"
              >
                Cancel
              </button>

              <button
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
