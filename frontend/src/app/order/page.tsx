"use client";

import {useState, useMemo} from "react"
import CustomerNavbar from "../../components/navbars/customerNavbar";
import { Fredericka_the_Great } from "next/font/google";

// TODO: somehow get it to show the order number in the url as well
export default function Order() {
  const orders = [
      {
      order_num: 233981,
      order_date: "2025-11-16",
      total: "$36.99",
      status: "Shipped",
      product_names: [
        { name: "Freddy", quantity: 1, price: "$1.23" },
        { name: "Octobuddy", quantity: 1, price: "$2.99" },
        { name: "Shibacito", quantity: 1, price: "$1.98" },
        { name: "Cloud Dog Deluxe", quantity: 1, price: "$3.12"},
      ],
      },
  ];
  
  const order = orders[0];

  return (
    <div className="relative w-full max-w-md mx-auto bg-center p-8">
      <img src="/stickers/receipt.png"/>
      
      {/* Order Number */}
      <h1 className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text absolute top-12 left-1/2 -translate-x-1/2 text-center text-3xl font-extrabold text-transparent">
        Order #{order.order_num}
      </h1>

      {/* Date and Status */}
      <p className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text absolute left-1/2 -translate-x-1/2 text-center text-lg font-medium text-transparent" style={{ top: "6.5rem" }}>
        {order.order_date} | {order.status}
      </p>

      {/* Ordered Items */}
      <div className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text absolute left-1/2 -translate-x-1/2 text-center text-lg font-bold text-transparent" style={{ top: "10rem" }}>
        {order.product_names.map((item, i) => ( 
          <div key={i} className="py-1">
            <div className="flex items-center text-lg font-semibold">
              <span className="w-1/2 text-left pl-3">{item.name}</span>
              <span className="w-1/4 text-center">x{item.quantity}</span>
              <span className="w-1/5 text-right pr-3">{item.price}</span>
            </div>

            {/* Lines */}
            <div className="h-[2px] mt-2 w-full animate-gradient my-6 bg-gradient-to-r from-magenta via-taffy to-rose rounded-full">
            </div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text absolute left-1/2 -translate-x-1/5 text-right text-lg font-bold text-transparent" style={{ top: "29rem" }}>
        <span>Total: </span>
        <span>{order.total}</span>

      </div>
    </div>
  );
}
