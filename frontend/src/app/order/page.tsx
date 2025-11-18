"use client";

import Image from "next/image";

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
        { name: "Cloud Dog Deluxe", quantity: 1, price: "$3.12" },
      ],
    },
  ];

  const order = orders[0];

  return (
    <div className="relative mx-auto w-full max-w-md bg-center p-8">
      <Image
        alt="Receipt template"
        src="/icons/receipt.svg"
        width={400}
        height={1000}
      />

      {/* Order Number */}
      <h1 className="animate-gradient absolute left-1/2 top-24 my-8 -translate-x-1/2 bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text text-center text-3xl font-extrabold text-transparent">
        Order #{order.order_num}
      </h1>

      {/* Date and Status */}
      <p className="animate-gradient absolute left-1/2 top-36 my-8 -translate-x-1/2 bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text text-center text-lg font-medium text-transparent">
        {order.order_date} | {order.status}
      </p>

      {/* Ordered Items */}
      <div className="animate-gradient absolute left-1/2 top-56 w-[300px] -translate-x-1/2 bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text text-lg font-bold text-transparent">
        {order.product_names.map((item, i) => (
          <div key={i} className="py-1">
            <div className="flex items-center text-lg font-semibold">
              <span className="w-1/2 pl-3 text-left">{item.name}</span>
              <span className="w-1/4 text-center">x{item.quantity}</span>
              <span className="w-1/5 pr-3 text-right">{item.price}</span>
            </div>

            {/* Lines */}
            <div className="animate-gradient my-6 mt-2 h-[1px] w-full rounded-full bg-rose/20"></div>
          </div>
        ))}
      </div>

      {/* Total */}
      <div className="animate-gradient absolute bottom-24 left-1/2 my-8 translate-x-1/3 bg-gradient-to-r from-magenta via-taffy to-rose bg-clip-text text-right text-lg font-bold text-transparent">
        <span>Total: </span>
        <span>{order.total}</span>
      </div>
    </div>
  );
}
