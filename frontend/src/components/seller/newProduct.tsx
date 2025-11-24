"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function NewProduct() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [stock, setStock] = useState<number>(1);
  const modalRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // TEMP SELLER ID
  // TODO: dynamically obtain
  const sellerId = 3;

  useEffect(() => {
    console.log("=== FILE INPUT DEBUG ===");
    console.log("File input element:", fileInputRef.current);
    console.log("Files in input:", fileInputRef.current?.files);
    console.log("Number of files:", fileInputRef.current?.files?.length);
    if (fileInputRef.current?.files?.[0]) {
      const file = fileInputRef.current.files[0];
      console.log("File details:", {
        name: file.name,
        type: file.type,
        size: file.size,
        lastModified: file.lastModified,
      });
    }
    console.log("Image preview URL:", imagePreview);
    console.log("========================");
  }, [imagePreview, fileInputRef.current?.files]);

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

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFormErrors((errors) => [
        ...errors,
        "Please upload a valid image file!",
      ]);
      return;
    }

    setSelectedFile(file);

    const url = URL.createObjectURL(file);
    setImagePreview(url);

    setFormErrors((errors) =>
      errors.filter((error) => error !== "Product image is required!")
    );
  };

  const validateForm = () => {
    const errors: string[] = [];

    if (!name.trim()) {
      errors.push("Product name is required!");
    }

    if (price <= 0) {
      errors.push("Price must be greater than 0!");
    }

    if (stock < 0) {
      errors.push("Stock cannot be negative!");
    }

    if (!selectedFile) {
      errors.push("Product image is required!");
    }

    setFormErrors(errors);
    console.log("Validation errors:", errors);
    console.log("Selected file:", selectedFile);

    return errors.length === 0;
  };

  const handleCancel = () => {
    setName("");
    setPrice(0);
    setStock(1);
    setImagePreview(null);
    setSelectedFile(null);
    setFormErrors([]);

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("=== SAVE BUTTON CLICKED ===");
    console.log("Selected file:", selectedFile);

    if (!validateForm()) {
      console.log("Form validation failed");
      return;
    }

    console.log("Form validation passed!");

    if (!selectedFile) {
      console.log("ERROR: No file found after validation passed!");
      setFormErrors(["File upload error - please try again"]);
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price.toString());
    formData.append("stock", stock.toString());
    formData.append("sellerId", sellerId.toString());
    formData.append("image", selectedFile);

    console.log("FormData created with file:", selectedFile.name);

    try {
      console.log("Sending request to backend...");

      // Test endpoint first
      const testRes = await fetch("http://localhost:5001/test-upload", {
        method: "POST",
        body: formData,
      });

      const testData = await testRes.json();
      console.log("Test upload response:", testData);

      if (testRes.ok) {
        // If test passes, create product
        const res = await fetch("http://localhost:5001/products", {
          method: "POST",
          body: formData,
        });

        if (res.ok) {
          const data = await res.json();
          console.log("Product created successfully:", data);
          setIsModalOpen(true);
          setFormErrors([]);
          handleCancel();
        } else {
          const errorData = await res.json();
          throw new Error(errorData.error || "Failed to create product");
        }
      } else {
        throw new Error(testData.error || "Test upload failed");
      }
    } catch (error: any) {
      console.error("Error creating product:", error);
      setFormErrors([error.message || "Failed to create new product."]);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="flex flex-col items-center justify-center gap-5">
      <h1 className="my-5 text-3xl text-magenta">Fill in product details</h1>

      <form onSubmit={handleSave} className="flex flex-row gap-10">
        {/* Display image/import image */}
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
              step="0.01"
              min="0.01"
              value={price}
              onChange={(e) => {
                const value = e.target.value;
                const newPrice = value === "" ? 0 : parseFloat(value);
                setPrice(newPrice);

                setFormErrors((errors) => {
                  const updated = errors.filter(
                    (err) => err !== "Price must be greater than 0!"
                  );

                  if (newPrice === 0) {
                    updated.push("Price must be greater than 0!");
                  }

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

                  if (newStock === 0) {
                    updated.push("Stock must be greater than 0!");
                  }

                  return updated;
                });
              }}
              className="rounded-lg border border-cherry-blossom px-2"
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
              type="submit"
              className="rounded-md border border-grape-jelly bg-lilac px-4 py-1 text-sm text-white hover:bg-mauve"
            >
              Save
            </button>

            {/* Temporary debug button */}
            <button
              type="button"
              onClick={() => {
                console.log("Selected file:", selectedFile);
                console.log("File input files:", fileInputRef.current?.files);
                console.log("Image preview:", imagePreview);
              }}
              className="mt-2 bg-gray-500 p-2 text-sm text-white"
            >
              Debug State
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
