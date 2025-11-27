"use client";

import Image from "next/image";
import StickerCard from "./stickerCard";
import { useEffect, useState } from "react";

type customerStickerInfoProps = {
  product_id: number;
  product_name: string;
  seller: string;
  price: number;
  image_url: string;
  stock: number;
};

export default function CustomerStickerInfo({
  product_id,
  product_name,
  seller,
  price,
  image_url,
  stock,
}: customerStickerInfoProps) {
  const [isAdding, setIsAdding] = useState(false);

  // TEMP HARDCODE VALUE
  const customer_id = 3;

  const handleAddToCart = async () => {
    setIsAdding(true);

    try {
      const response = await fetch(
        `http://localhost:5001/cart/customer/${customer_id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product_id: product_id,
            quantity: 1,
          }),
        }
      );
      const data = await response.json();

      if (response.ok) {
        console.log("Added to cart:", data);
      } else {
        console.error("Failed to add to cart:", data.error);
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <StickerCard stickerName={product_name} stickerUrl={image_url} />
      <div className="flex flex-row justify-between px-2">
        <div className="flex flex-col">
          <p className="text-lg text-rose">{product_name}</p>
          <p className="text-taffy">{seller}</p>
          <p className="text-taffy">${price.toFixed(2)}</p>
          <p className="text-sm text-taffy">{stock} in stock</p>
        </div>
        <button
          onClick={handleAddToCart}
          disabled={isAdding || stock === 0}
          className="transition-transform hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Image
            src="/icons/shopping_cart.svg"
            alt="Add to cart"
            width={30}
            height={30}
            className={isAdding ? "animate-pulse" : ""}
          />
        </button>
      </div>
    </div>
  );
}
