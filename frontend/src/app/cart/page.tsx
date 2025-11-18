"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// TODO: figure out how to make the receipt grow dynamically
// last choice is to manually create the receipt as a coded svg

export default function Cart() {
  const [user, setUser] = useState<any>(null);
  const [items, setItems] = useState([
    {
      product_id: 1234,
      product_name: "Freddy",
      seller_name: "FrogPrints",
      stock: 12,
      price: 12.3,
      quantity: 1,
      image: "fred_stk.png",
    },
    {
      product_id: 1245,
      product_name: "Cappybara",
      seller_name: "CappyPrints",
      stock: 9,
      price: 12.3,
      quantity: 1,
      image: "capybara_stk.png",
    },
  ]);

  //const cart = cartItems[0];
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  useEffect(() => {
    const saved = localStorage.getItem("stickarooUser");
    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  const updateQuantity = (index: number, newQuantity: number) => {
    const update = [...items];
    update[index].quantity = newQuantity;
    setItems(update);
  };

  const deleteItem = (index: number) => {
    const update = items.filter((_, i) => i !== index);
    setItems(update);
  };

  return (
    <div className="relative mx-auto flex w-full max-w-2xl flex-col gap-5 bg-center pt-10">
      <h1 className="animate-gradient mb-5 w-full bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text text-center text-3xl font-extrabold text-transparent">
        Your Shopping Cart
      </h1>

      {/* Cart Box */}
      <div className="w-full rounded-2xl bg-baby-pink p-6 shadow-lg">
        {/* Cart Items */}
        <div className="mt-8 flex flex-col gap-6">
          {items.map((item, i) => (
            <div
              key={item.product_id}
              className="flex items-start justify-between border-b border-taffy/40 pb-4"
            >
              {/* Image, Name, Seller, Stock */}
              <div className="flex gap-4">
                <div className="relative h-28 w-28">
                  <Image
                    src={`/stickers/${item.image}`}
                    alt={item.product_name}
                    fill
                    className="object-contain"
                  />
                </div>

                <div>
                  <p className="text-lg font-semibold text-rose">
                    {item.product_name}
                  </p>
                  <p className="text-lg text-taffy">{item.seller_name}</p>
                  <p className="text-lg text-taffy">Stock: {item.stock}</p>
                </div>
              </div>

              {/* Price */}
              <div className="flex w-20 flex-col items-center">
                <p className="text-xl font-bold text-mauve">
                  ${item.price.toFixed(2)}
                </p>

                {/* Quantity */}
                <select
                  value={item.quantity}
                  onChange={(e) => updateQuantity(i, Number(e.target.value))}
                  className="mt-2 w-14 rounded-xl border-2 border-grape-jelly bg-lavender p-1 text-center text-grape-jelly"
                >
                  {Array.from({ length: item.stock }, (_, n) => n + 1).map(
                    (num) => (
                      <option key={num} value={num} className="text-mauve">
                        {num}
                      </option>
                    )
                  )}
                </select>

                {/* Delete Button */}
                <div className="mt-1 flex w-10 items-center justify-center text-sm text-mauve">
                  <button
                    onClick={() => deleteItem(i)}
                    className="text-sm text-mauve hover:underline"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex w-full justify-end pr-8">
        <div className="flex flex-col items-center gap-3">
          {/* Total */}
          <div className="text-xl font-bold text-mauve">
            Total: ${total.toFixed(2)}
          </div>

          <button className="w-32 rounded-xl border-2 border-grape-jelly bg-lavender py-2 text-center text-[16px] font-semibold text-grape-jelly drop-shadow-md hover:bg-mauve hover:text-white">
            Checkout →
          </button>
        </div>
      </div>
    </div>
  );
}
