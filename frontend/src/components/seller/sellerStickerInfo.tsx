"use client";

import Image from "next/image";
import StickerCard from "../stickerCard";
import { useState } from "react";

type sellerStickerInfoProps = {
  productName: string;
  price: number;
  stock: number;
  onEdit?: (name: string, price: number, stock: number) => void;
};

export default function SellerStickerInfo({
  productName,
  price,
  stock,
  onEdit,
}: sellerStickerInfoProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editedName, setEditedName] = useState(productName);
  const [editedPrice, setEditedPrice] = useState(price);
  const [editedStock, setEditedStock] = useState(stock);

  const handleSave = () => {
    // TODO: CONNECT WITH BACKEND
    if (onEdit) {
      onEdit(editedName, editedPrice, editedStock);
    }
    setIsModalOpen(false);
  };

  const handleDelete = () => {
    // TODO: CONNECT WITH BACKEND
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="flex flex-col gap-2">
        {/* TODO: make the url dynamic */}
        <div className="relative w-fit">
          <StickerCard
            stickerName={productName}
            stickerUrl="/stickers/samoyed_stk.png"
          />
          <Image
            src="/icons/edit.svg"
            alt="Edit icon"
            width={20}
            height={20}
            className="absolute right-2 top-2 cursor-pointer transition hover:scale-110"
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

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="flex w-[500px] gap-5 rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center">
              {/* TODO: make image dynamic */}
              <Image
                src="/stickers/samoyed_stk.png"
                alt="Sticker preview"
                width={200}
                height={200}
                className="pointer-events-none rounded-lg"
              />
            </div>
            <div className="flex w-full flex-col gap-3">
              <h2 className="text-2xl font-semibold text-magenta">
                Edit Product
              </h2>

              <label className="flex flex-col text-cherry-blossom">
                Name
                <input
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="rounded-md border px-2 py-1"
                />
              </label>

              <label className="flex flex-col text-cherry-blossom">
                Price
                <input
                  type="number"
                  step="0.01"
                  value={editedPrice}
                  onChange={(e) => setEditedPrice(parseFloat(e.target.value))}
                  className="rounded-md border px-2 py-1"
                />
              </label>

              <label className="flex flex-col text-cherry-blossom">
                Stock
                <input
                  type="number"
                  value={editedStock}
                  onChange={(e) => setEditedStock(parseInt(e.target.value))}
                  className="rounded-md border px-2 py-1"
                />
              </label>
              <div className="mt-3 flex justify-between">
                <button
                  onClick={handleDelete}
                  className="rounded-md bg-taffy px-4 py-1 text-sm text-white drop-shadow-md hover:bg-taffy/70"
                >
                  Delete
                </button>
                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="rounded-md bg-gray-300 px-4 py-1 text-sm text-black drop-shadow-md hover:bg-gray-300/60"
                  >
                    Cancel
                  </button>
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
