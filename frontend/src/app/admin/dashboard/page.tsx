import Link from "next/link";

export default function AdminDashboard() {
  return (
    <div className="my-8 flex flex-col gap-10">
      <h1 className="animate-gradient my-8 bg-gradient-to-r from-magenta via-taffy to-cherry-blossom bg-clip-text text-center text-4xl font-extrabold text-transparent">
        Seller Dashboard
      </h1>

      <div className="flex flex-col gap-5">
        <h1 className="text-center text-2xl text-taffy">Quick Navigation:</h1>

        <ul className="flex list-disc flex-col items-center justify-center gap-2 pl-6 text-lg text-taffy">
          <li>
            <Link href="/admin/view-users" className="hover:text-mauve">
              All Users
            </Link>
          </li>
          <li>
            <Link href="/admin/view-products" className="hover:text-mauve">
              All Products
            </Link>
          </li>
          <li>
            <Link href="/admin/view-orders" className="hover:text-mauve">
              All Orders
            </Link>
          </li>
          <li>
            <Link href="/admin/view-order-items" className="hover:text-mauve">
              All Order Items
            </Link>
          </li>
          <li>
            <Link href="/admin/view-carts" className="hover:text-mauve">
              All Carts
            </Link>
          </li>
          <li>
            <Link href="/admin/view-cart-items" className="hover:text-mauve">
              All Cart Items
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
