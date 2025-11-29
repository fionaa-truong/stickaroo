"use client";

import Image from "next/image";
import StickerCard from "./stickerCard";
import { useEffect, useRef, useState } from "react";
import { useAuth } from "../components/AuthContext";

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
  // initialize variables
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);
  const [isAdding, setIsAdding] = useState(false);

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

  // displays the pop up with the respective message
  const showModal = (message: string) => {
    setModalMessage(message);
    setIsModalOpen(true);
  };

  // closes the pop up
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // add product to cart
  const handleAddToCart = async () => {
    // notifies the user if the product cannot be added to cart due to insufficient stock
    if (stock === 0) {
      showModal("This product is out of stock");
      return;
    }

    // notifies the user that they must be signed in to add items to their cart
    if (!user) {
      showModal("Please log in to add items to cart!");
      return;
    }

    setIsAdding(true); // adds the product to cart

    // connect to the backend to add the cart and cart items to the database
    try {
      const response = await fetch(
        `http://localhost:5001/api/cart/customer/${user.user_id}`,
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

      // waits for communication to verify if the action was successful or failed
      if (response.ok) {
        console.log("Added to cart:", data);
        showModal("Product added to cart successfully!");
      } else {
        console.error("Failed to add to cart:", data.error);
        showModal(data.error || "Failed to add product to cart!");
      }
    } catch (error) {
      console.error("Error adding to cart:", error);
      showModal("Error adding product to cart!");
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <StickerCard stickerName={product_name} stickerUrl={image_url} />

      {/* Product details */}
      <div className="flex flex-row justify-between px-2">
        <div className="flex flex-col">
          <p className="text-lg text-rose">{product_name}</p>
          <p className="text-taffy">{seller}</p>
          <p className="text-taffy">${price.toFixed(2)}</p>
          <p
            className={`text-sm ${stock === 0 ? "text-gray-400" : "text-taffy"}`}
          >
            {stock === 0 ? "Out of stock" : `${stock} in stock`}
          </p>
        </div>

        {/* Cart button, which is disabled when a product is being added to the cart, user is not logged in, or product is out of stock */}
        <button
          onClick={handleAddToCart}
          disabled={isAdding || stock === 0 || !user}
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

      {/* pop up to notify the user of success/failure */}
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
            {modalMessage}
          </div>
        </div>
      )}
    </div>
  );
}
