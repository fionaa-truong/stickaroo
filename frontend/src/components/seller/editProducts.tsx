import { useState } from "react";
import SellerStickerInfo from "./sellerStickerInfo";

export default function EditProducts() {
  const Product = [
    {
      name: "fjsdk",
      price: 3.2,
      stock: 3,
      imageUrl: "/stickers/capybara_stk.png",
    },
  ];

  const hasProducts = Product.length > 0;

  return (
    <div className="flex flex-col items-center gap-5">
      {hasProducts ? (
        <div className="flex flex-col items-center justify-center gap-10">
          <h1 className="mt-5 text-3xl text-magenta">Select Product to Edit</h1>
          <div className="mb-10 grid grid-cols-3 gap-x-32 gap-y-20">
            <SellerStickerInfo productName="Capybara" price={4.5} stock={5} />
            <SellerStickerInfo productName="Capybara" price={2} stock={10} />
            <SellerStickerInfo productName="Capybara" price={2.35} stock={2} />
            <SellerStickerInfo productName="Capybara" price={12} stock={20} />
            <SellerStickerInfo productName="Capybara" price={4} stock={15} />
          </div>
        </div>
      ) : (
        <h1 className="mt-44 text-2xl text-red-600">
          No products to edit! Add a product first.
        </h1>
      )}
    </div>
  );
}
