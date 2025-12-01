"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useAuth } from "../../../components/AuthContext";
import { useParams, useRouter } from "next/navigation";

type OrderItem = {
  name: string;
  quantity: number;
  price: string;
  subtotal?: string;
};

type Order = {
  order_no: number;
  order_date: string;
  total_amount: string;
  status: string;
  items: OrderItem[];
};

export default function Order() {
  const { user } = useAuth();
  const router = useRouter();
  const params = useParams();
  const orderNo = params.orderNum;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // fetch specific order items for customers
  useEffect(() => {
    const fetchOrders = async () => {
      // user must be logged in and order number must exist
      if (!user || !orderNo) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:5001/api/order_items/order/${orderNo}`
        );

        const data = await response.json();

        if (response.ok) {
          setOrder(data);
        } else {
          console.log("Error from backend:", data.error);
          setError(data.error || "Failed to load orders");
        }
      } catch (err) {
        console.error("Error fetching orders:", err);
        setError("Error loading orders");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [orderNo, user]);

  // loading screen
  if (loading) {
    return (
      <p className="mt-20 text-center text-lg text-rose">
        Loading order items...
      </p>
    );
  }

  // error screen to enable users to view errors in the UI
  if (error) {
    return <p className="mt-20 text-center text-2xl text-red-600">{error}</p>;
  }

  // displays message if order does not exist
  if (!order) {
    return (
      <p className="mt-20 text-center text-2xl text-red-600">
        Order not found!
      </p>
    );
  }

  return (
    <div className="relative mx-auto flex w-full max-w-md flex-col gap-10 bg-center p-8">
      <div className="flex justify-center">
        {/* Return to the parent order screen with all of the all orders */}
        <button
          onClick={() => router.back()}
          className="flex w-40 items-center justify-center rounded-xl border border-gray-600 bg-gray-300/90 px-4 py-2 text-gray-700 drop-shadow-lg hover:bg-gray-300/60"
        >
          ← Back to Orders
        </button>
      </div>

      <div>
        {/* Receipt template background image */}
        <Image
          alt="Receipt template"
          src="/icons/receipt.svg"
          width={400}
          height={1000}
          className="w-full"
        />

        {/* Order Number */}
        <h1 className="absolute left-1/2 top-36 my-8 -translate-x-1/2 bg-rose bg-clip-text text-center text-3xl font-extrabold text-transparent">
          Order #{order.order_no}
        </h1>

        {/* Date and Status */}
        <p className="absolute left-1/2 top-48 my-8 -translate-x-1/2 bg-rose bg-clip-text text-center text-lg font-light text-transparent">
          {order.order_date} | {order.status}
        </p>

        {/* Scrollable Ordered Items */}
        <div className="absolute left-1/2 top-72 h-64 w-[300px] -translate-x-1/2 overflow-y-auto">
          <div className="bg-rose bg-clip-text text-lg text-transparent">
            {order.items.map((item, i) => (
              <div key={i} className="py-1">
                <div className="flex items-center text-lg">
                  <span
                    className="w-1/2 truncate pl-3 text-left"
                    title={item.name}
                  >
                    {item.name}
                  </span>
                  <span className="w-1/4 text-center">x{item.quantity}</span>
                  <span className="w-1/5 pr-3 text-right">{item.price}</span>
                </div>

                {/* Lines */}
                <div className="my-6 mt-2 h-[1px] w-full rounded-full bg-rose/30" />
              </div>
            ))}
          </div>
        </div>

        {/* Total */}
        <div className="absolute bottom-20 left-1/2 my-8 translate-x-1/4 bg-taffy bg-clip-text text-right text-xl font-bold text-transparent">
          <span>Total: </span>
          <span>{order.total_amount}</span>
        </div>
      </div>
    </div>
  );
}
