"use client";
import Link from "next/link";
import CustomerStickerInfo from "../components/customerStickerInfo";
import { useAuth } from "../components/AuthContext";
import { useRouter } from "next/navigation";
// temp landing page
// TODO: Think about if the customer/seller should display the name AND ID or just ID
// TODO: replace temporary components with customer landing page
// TODO: Landing page steps
// 1. use a 3 column grid
// 2. create a card component that takes in props (image src, product name, seller, price) and cart icon (static)
// 3. pass in props in another file

export default function Home() {
  const { logout } = useAuth();
  const router = useRouter();
  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-cherry-blossom bg-clip-text text-center text-4xl font-extrabold text-transparent">
        Browse Stickers
      </h1>

      <button
        onClick={() => {
          logout();
          router.push("/sign-in");
        }}
      >
        Logout
      </button>
      <div className="mb-20 mt-5 grid grid-cols-3 gap-x-32 gap-y-20">
        <CustomerStickerInfo productName="Samoyed" seller="Eve" price={1.2} />
        <CustomerStickerInfo productName="Shiba" seller="Alice" price={2.45} />
        <CustomerStickerInfo productName="Octocat" seller="Bob" price={3.99} />
        <CustomerStickerInfo productName="Samoyed" seller="Eve" price={1.2} />
        <CustomerStickerInfo productName="Shiba" seller="Alice" price={2.45} />
        <CustomerStickerInfo productName="Octocat" seller="Bob" price={3.99} />
      </div>

      {/* TEMP navigation*/}
      <Link href="/sign-up">sign up</Link>
      <Link href="/sign-in">sign in</Link>
      <Link href="/account">account</Link>

      <h1 className="text-2xl text-red-500">ADMIN</h1>
      <Link href="/admin/view-users">view users</Link>
      <Link href="/admin/view-orders">view orders</Link>
      <Link href="/admin/view-order-items">view order items</Link>
      <Link href="/admin/view-carts">view carts</Link>
      <Link href="/admin/view-cart-items">view cart items</Link>

      <h1 className="text-2xl text-red-500">CUSTOMER</h1>
      <Link href="/cart">view user cart</Link>
      <Link href="/checkout">checkout</Link>
      <Link href="/order-list">view order list</Link>
      <Link href="/order">view order</Link>

      <h1 className="text-2xl text-red-500">SELLER</h1>
      <Link href="/seller/view-orders">view orders</Link>
      <Link href="/seller/view-order-items">view order items</Link>
      <Link href="/seller/dashboard" className="mb-20">
        dashboard
      </Link>
    </div>
  );
}
