"use client";

import { useEffect, useRef, useState } from "react";
import { useAuth } from "../../components/AuthContext";
import Link from "next/link";

type CartItem = {
  product_id: number;
  product_name: string;
  seller_name: string;
  stock: number;
  price: number;
  quantity: number;
  image: string;
};

export default function Cart() {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);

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

  // calculate the total based on the price per item and the quantity
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // displays the pop up with respective message
  const showModal = (message: string) => {
    setModalMessage(message);
    setIsModalOpen(true);
  };

  // closes the pop up
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // retrieves the product image from local storage
  const getImageUrl = (imageUrl: string | undefined) => {
    // default image fallback
    if (!imageUrl) {
      return "/default.svg";
    }

    // handles the retrieval of the product from local storage based on the url
    if (imageUrl.startsWith("/uploads/")) {
      return `http://localhost:5001${imageUrl}`;
    } else {
      return `http://localhost:5001/uploads/${imageUrl}`;
    }
  };

  // retrieve items from a customer's cart
  const fetchCartItems = async () => {
    // user must be logged in
    if (!user) {
      setLoading(false);
      return;
    }

    // attempts to communicate with the backend to retrieve the customer's cart
    try {
      const response = await fetch(
        `http://localhost:5001/api/cart/customer/${user.user_id}`
      );

      const data = await response.json();

      if (response.ok) {
        // extract cart items if successful
        setItems(data.items || []);
      } else {
        // display error if unsucessful
        showModal(data.error || "Failed to load cart");
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
      showModal("Error loading cart");
    } finally {
      setLoading(false);
    }
  };

  // updates when cart items changes
  useEffect(() => {
    fetchCartItems();
  }, [user]);

  // update the quantity of an item in the cart
  const updateQuantity = async (index: number, newQuantity: number) => {
    // early exit if quantity is less than one or user is not logged in
    if (newQuantity < 1 || !user) return;

    const item = items[index];

    if (newQuantity > item.stock) {
      showModal(`Cannot add more than the available stock of ${item.stock}`);
      return;
    }

    // attempts to retrieve the customer's cart
    try {
      const response = await fetch(
        `http://localhost:5001/api/cart/customer/${user.user_id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product_id: item.product_id,
            quantity: newQuantity,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        // if successful, update the quantity and keep all other details the same
        const updated = [...items];
        updated[index].quantity = newQuantity;
        setItems(updated);
        showModal("Quantity updated successfully!"); // display success
      } else {
        // display the error
        showModal(data.error || "Failed to update quantity");
      }
    } catch (error) {
      console.error("Error updating quantity:", error);
      showModal("Error updating quantity");
    }
  };

  // delete item from the cart
  const deleteItem = async (index: number) => {
    // user must be logged in
    if (!user) return;

    const item = items[index];

    // attempts to retrieve the customer's cart
    try {
      const response = await fetch(
        `http://localhost:5001/api/cart/customer/${user.user_id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            product_id: item.product_id,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        // create a new array after removing the item from the cart
        const updated = items.filter((_, i) => i !== index);
        setItems(updated);
        showModal("Item removed from cart");
      } else {
        showModal(data.error || "Failed to remove item");
      }
    } catch (error) {
      console.error("Error removing item:", error);
      showModal("Error removing item");
    }
  };

  const handleCheckout = async () => {
    // user must be logged in and there must be items in the cart in order to checkout
    if (!user || items.length === 0) return;

    console.log("Checkout items:", items);
    console.log("Checkout payload:", {
      items: items.map((item) => ({
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.price,
      })),
    });

    try {
      const response = await fetch(
        `http://localhost:5001/api/checkout/${user.user_id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            items: items.map((item) => ({
              product_id: item.product_id,
              quantity: item.quantity,
              price: item.price,
            })),
          }),
        }
      );

      const data = await response.json();
      console.log("Checkout response:", data); // Debug response

      if (response.ok) {
        showModal("Checkout successful! Order has been placed.");
        // Clear the cart after successful checkout
        setItems([]);
      } else {
        showModal(data.error || "Checkout failed. Please try again.");
      }
    } catch (error) {
      console.error("Error during checkout:", error);
      showModal("Error checking out items. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="my-8 flex flex-col gap-10">
        <h1 className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-cherry-blossom bg-clip-text text-center text-4xl font-extrabold text-transparent">
          Your shopping Cart
        </h1>
        <p className="animate-pulse text-center text-2xl text-cherry-blossom">
          Loading your shopping cart ...
        </p>
      </div>
    );
  }

  return (
    <div className="relative mx-auto flex w-full max-w-2xl flex-col gap-5 bg-center pt-10">
      <h1 className="animate-gradient mb-5 w-full bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text text-center text-3xl font-extrabold text-transparent">
        Your Shopping Cart
      </h1>

      <div className="w-full rounded-2xl bg-baby-pink p-6 shadow-lg">
        <div className="mt-8 flex flex-col gap-6">
          {!user ? (
            <div className="-mt-6 text-center text-xl text-red-600">
              Please log in to view your cart!
            </div>
          ) : items.length === 0 ? (
            <div className="-mt-6 text-center text-xl text-red-600">
              Your cart is empty. Add items to your cart{" "}
              <Link href="/dashboard" className="font-semibold underline">
                here
              </Link>
              !
            </div>
          ) : (
            // map through each product to display its details

            items.map((item, i) => (
              <div
                key={item.product_id}
                className="flex items-start justify-between border-b border-taffy/40 pb-4"
              >
                <div className="flex gap-4">
                  <div className="relative h-28 w-28">
                    <img
                      src={getImageUrl(item.image)}
                      alt={item.product_name}
                    />
                  </div>

                  <div>
                    <p className="text-lg font-semibold text-rose">
                      {item.product_name}
                    </p>
                    <p className="text-lg text-taffy">{item.seller_name}</p>
                    <p className="text-lg text-taffy">
                      Stock:{" "}
                      {item.stock > 0
                        ? item.stock
                        : "This item is no longer available :("}
                    </p>
                  </div>
                </div>

                {/* Price of product */}
                <div className="flex w-20 flex-col items-center">
                  <p className="text-xl font-bold text-mauve">
                    ${item.price.toFixed(2)}
                  </p>

                  {/* Update quantity */}
                  <select
                    value={item.quantity}
                    onChange={(e) => updateQuantity(i, Number(e.target.value))}
                    className="mt-2 w-14 rounded-xl border-2 border-grape-jelly bg-lavender p-1 text-center text-grape-jelly"
                    disabled={item.stock <= 0}
                  >
                    {Array.from({ length: item.stock }, (_, n) => n + 1).map(
                      (num) => (
                        <option key={num} value={num} className="text-mauve">
                          {num}
                        </option>
                      )
                    )}
                  </select>

                  {/* Delete item from cart */}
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
            ))
          )}
        </div>
      </div>

      {/* Display the total only if there are items in the cart */}
      {user && items.length > 0 && (
        <div className="flex w-full justify-end pr-8">
          <div className="flex flex-col items-center gap-3">
            {/* Total */}
            <div className="text-xl font-bold text-mauve">
              Total: ${total.toFixed(2)}
            </div>

            <button
              onClick={handleCheckout}
              className="mb-10 w-32 rounded-xl border-2 border-grape-jelly bg-lavender py-2 text-center text-[16px] font-semibold text-grape-jelly drop-shadow-md hover:bg-mauve hover:text-white"
            >
              Checkout →
            </button>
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
            {modalMessage}
          </div>
        </div>
      )}
    </div>
  );
}
