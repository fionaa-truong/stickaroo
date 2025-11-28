import Image from "next/image";
import Link from "next/link";
import { useAuth } from "../AuthContext";

// enables sellers to quickly navigate between the seller dashboard (creating/editing products), account, and logging out
export default function SellerNavbar() {
  const { logout } = useAuth();

  return (
    <div className="relative z-10 flex w-full items-center justify-between border-b border-[#CACACA] bg-warm-white px-10 py-7">
      <Link
        href="/seller/dashboard"
        className="absolute left-1/2 -translate-x-1/2 transform text-5xl font-bold text-cherry-blossom transition-transform hover:scale-105"
      >
        Stickaroo
      </Link>

      <div className="ml-auto flex items-center gap-8">
        {/* Orders */}
        <Link href="/seller/view-orders">
          <Image
            src="/icons/orders.svg"
            alt="Orders Icon"
            width={30}
            height={30}
            className="transition-transform hover:scale-110"
          />
        </Link>

        {/* Manage products */}
        <Link href="/seller/dashboard">
          <Image
            src="/icons/tag.svg"
            alt="Tag Icon"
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
