"use client";
import { useEffect, useState } from "react";

export default function Checkout() {
  const [cartItems, setCartItems] = useState([]);

  const getTotal = () => {
    return cartItems.reduce((sum, item) => sum + item.item_price * item.qty, 0);
  };

  // TEMP HARD CODED CART ITEMS
  useEffect(() => {
    setCartItems([
      {
        product_ID: 101,
        seller_id: 1,
        seller: "TechStore",
        item_price: 999.99,
        qty: 1,
        product_name: "sticker 1",
      },
      {
        product_ID: 102,
        seller_id: 1,
        seller: "TechStore",
        item_price: 29.99,
        qty: 2,
        product_name: "sticker 2",
      },
      {
        product_ID: 201,
        seller_id: 2,
        seller: "MobileHub",
        item_price: 699.99,
        qty: 1,
        product_name: "sticker 3",
      },
      {
        product_ID: 301,
        seller_id: 3,
        seller: "AudioWorld",
        item_price: 149.99,
        qty: 3,
        product_name: "sticker 4",
      },
      {
        product_ID: 401,
        seller_id: 1,
        seller: "TechStore",
        item_price: 449.99,
        qty: 2,
        product_name: "sticker 5",
      },
    ]);
  }, []);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    phone: "",
    cardName: "",
    cardNumber: "",
    expDate: "",
    cvv: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // prevents page reload

    const payload = {
      ...formData,
      items: cartItems,
      total: getTotal().toFixed(2),
    };

    // TODO: need to create api endpoint in app.py for checkout order
    try {
      const res = await fetch("http://localhost:5000/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("Server response:", data);
    } catch (error) {
      console.error("Checkout error:", error);
    }
  };

  return (
    <div className="grid min-h-screen grid-cols-1 md:grid-cols-5">
      {/* Form */}
      <form
        id="checkout-form"
        onSubmit={handleSubmit}
        className="col-span-3 flex flex-col items-center justify-start gap-12 p-8 text-rose"
      >
        {/* Shipping Info */}
        <div className="w-full max-w-lg">
          <h1 className="mb-4 text-2xl font-extrabold">Shipping Information</h1>

          <div className="grid grid-cols-2 gap-4">
            {/* First Name */}
            <div className="flex flex-col">
              <label className="text-lg">First Name</label>
              <input
                className="text-md w-full rounded-lg border-2 border-taffy bg-baby-pink px-3 py-2"
                type="text"
                name="firstName"
                onChange={handleChange}
                value={formData.firstName}
              />
            </div>

            {/* Last Name */}
            <div className="flex flex-col">
              <label className="text-lg">Last Name</label>
              <input
                className="text-md w-full rounded-lg border-2 border-taffy bg-baby-pink px-3 py-2"
                type="text"
                name="lastName"
                onChange={handleChange}
                value={formData.lastName}
              />
            </div>

            {/* Email */}
            <div className="col-span-2 flex flex-col">
              <label className="text-lg">Email</label>
              <input
                className="text-md w-full rounded-lg border-2 border-taffy bg-baby-pink px-3 py-2"
                type="email"
                name="email"
                onChange={handleChange}
                value={formData.email}
              />
            </div>

            {/* Address */}
            <div className="col-span-2 flex flex-col">
              <label className="text-lg">Address</label>
              <input
                className="text-md w-full rounded-lg border-2 border-taffy bg-baby-pink px-3 py-2"
                type="text"
                name="address"
                onChange={handleChange}
                value={formData.address}
              />
            </div>

            {/* Phone */}
            <div className="col-span-2 flex flex-col">
              <label className="text-lg">Phone Number</label>
              <input
                className="text-md w-full rounded-lg border-2 border-taffy bg-baby-pink px-3 py-2"
                type="text"
                name="phone"
                onChange={handleChange}
                value={formData.phone}
              />
            </div>
          </div>
        </div>

        {/* Payment Info */}
        <div className="w-full max-w-lg">
          <h1 className="mb-4 text-2xl font-extrabold">Payment</h1>

          <div className="grid grid-cols-2 gap-4">
            {/* Name on Card */}
            <div className="col-span-2 flex flex-col">
              <label className="text-lg">Name on Card</label>
              <input
                className="text-md w-full rounded-lg border-2 border-taffy bg-baby-pink px-3 py-2"
                type="text"
                name="cardName"
                onChange={handleChange}
                value={formData.cardName}
              />
            </div>

            {/* Card Number */}
            <div className="col-span-2 flex flex-col">
              <label className="text-lg">Card Number</label>
              <input
                className="text-md w-full rounded-lg border-2 border-taffy bg-baby-pink px-3 py-2"
                type="text"
                name="cardNumber"
                onChange={handleChange}
                value={formData.cardNumber}
              />
            </div>

            {/* Exp */}
            <div className="flex flex-col">
              <label className="text-lg">Exp (MM/YY)</label>
              <input
                className="text-md w-full rounded-lg border-2 border-taffy bg-baby-pink px-3 py-2"
                type="text"
                name="expDate"
                onChange={handleChange}
                value={formData.expDate}
              />
            </div>

            {/* CVV */}
            <div className="flex flex-col">
              <label className="text-lg">CVV</label>
              <input
                className="text-md w-full rounded-lg border-2 border-taffy bg-baby-pink px-3 py-2"
                type="text"
                name="cvv"
                onChange={handleChange}
                value={formData.cvv}
              />
            </div>
          </div>
        </div>
      </form>

      {/* Summary */}
      <div className="col-span-2 flex flex-col items-center overflow-y-auto bg-lavender p-10 text-grape-jelly shadow-md">
        <div className="w-full max-w-md">
          <h1 className="text-center text-2xl font-semibold">Summary</h1>

          <div className="p-4">
            {cartItems.map((item) => (
              <div
                key={item.product_ID}
                className="grid grid-cols-2 grid-rows-2 py-2"
              >
                <p className="text-lg">{item.product_name}</p>
                <p className="justify-self-end">
                  ${(item.qty * item.item_price).toFixed(2)}
                </p>
                <p className="col-span-2 text-sm text-grape-jelly text-opacity-50">
                  {item.qty} × ${item.item_price}
                </p>
              </div>
            ))}
          </div>

          <hr className="my-4 border-t-2 border-grape-jelly" />

          <div className="grid grid-cols-2 text-xl">
            <p>Total Order Amount:</p>
            <p className="justify-self-end">${getTotal().toFixed(2)}</p>
          </div>

          {/* Checkout Button */}
          <div className="mt-4 flex justify-center">
            <button
              className="mt-4 w-40 rounded-lg bg-chewed-gum p-3 text-rose shadow-sm ring-1 ring-taffy transition-all duration-200 hover:bg-taffy hover:text-white"
              type="submit"
              form="checkout-form"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
