import Image from "next/image";
import Link from "next/link";
import { useAuth } from "../AuthContext";

// TODO: reroute to customer dashboard once changed
// enables customers to quickly navigate between their cart, orders, account, and sign out
export default function CustomerNavbar() {
  const { logout } = useAuth();

  return (
    <div className="relative z-10 flex w-full items-center justify-between border-b border-[#CACACA] bg-warm-white px-10 py-7">
      <Link
        href="/"
        className="absolute left-1/2 -translate-x-1/2 transform text-5xl font-bold text-cherry-blossom transition-transform hover:scale-105"
      >
        Stickaroo
      </Link>
      <div className="ml-auto flex items-center gap-8">
        {/* Orders */}
        <Link href="order-list">
          <Image
            src="/icons/orders.svg"
            alt="Orders Icon"
            width={30}
            height={30}
            className="transition-transform hover:scale-110"
          />
        </Link>

        {/* Cart */}
        <Link href="/cart">
          <Image
            src="/icons/shopping_cart.svg"
            alt="Cart Icon"
            width={26}
            height={26}
            className="transition-transform hover:scale-110"
          />
        </Link>

        {/* Account */}
        <Link href="/account">
          <Image
            src="/icons/person.svg"
            alt="Account Icon"
            width={22}
            height={22}
            className="transition-transform hover:scale-110"
          />
        </Link>

        {/* Logout */}
        <Link
          href="/sign-out"
          onClick={() => {
            logout();
          }}
        >
          <Image
            src="/icons/logout.svg"
            alt="Log out Icon"
            width={22}
            height={22}
            className="hover:scale-110"
          />
        </Link>
      </div>
    </div>
  );
}
