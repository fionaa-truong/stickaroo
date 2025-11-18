"use client";

import Image from "next/image";
import StickerCard from "./stickerCard";
import { useEffect } from "react";

type customerStickerInfoProps = {
  productName: string;
  seller: string;
  price: number;
};

export default function CustomerStickerInfo({
  productName,
  seller,
  price,
}: customerStickerInfoProps) {
  const handleAddToCart = useEffect(() => {});

  return (
    <div className="flex flex-col gap-2">
      {/* TODO: make the url dynamic */}
      <StickerCard
        stickerName={productName}
        stickerUrl="/stickers/samoyed_stk.png"
      />
      <div className="flex flex-row justify-between px-2">
        <div className="flex flex-col">
          <p className="text-lg text-rose">{productName}</p>
          <p className="text-taffy">{seller}</p>
          <p className="text-taffy">${price.toFixed(2)}</p>
        </div>
        <Image
          src="/icons/shopping_cart.svg"
          alt="Add to cart"
          width={30}
          height={30}
          className="hover:scale-110"
        />
      </div>
    </div>
  );
}
