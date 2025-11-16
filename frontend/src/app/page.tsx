import Link from "next/link";

// temp landing page
// TODO: Think about if the customer/seller should display the name AND ID or just ID
// TODO: replace temporary components with customer landing page
// TODO: Landing page steps
// 1. use a 3 column grid
// 2. create a card component that takes in props (image src, product name, seller, price) and cart icon (static)
// 3. pass in props in another file

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center">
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
      <Link href="/seller/dashboard">dashboard</Link>
    </div>
  );
}
