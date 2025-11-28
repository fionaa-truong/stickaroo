"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useAuth } from "../AuthContext";

// enable admins to view all tables, modify their account, and log out
export default function AdminNavbar() {
  // initialize variables
  const { logout } = useAuth();
  const [gridOpen, setGridOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // drop down menu selection values
  const adminTables = [
    { name: "View Users", href: "/admin/view-users" },
    { name: "View Products", href: "/admin/view-products" },
    { name: "View Orders", href: "/admin/view-orders" },
    { name: "View Order Items", href: "/admin/view-order-items" },
    { name: "View Carts", href: "/admin/view-carts" },
    { name: "View Cart Items", href: "/admin/view-cart-items" },
  ];

  // handles clicks outside of the dropdown
  useEffect(() => {
    function handleOuterClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setGridOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOuterClick);
    return () => document.removeEventListener("mousedown", handleOuterClick);
  }, []);

  return (
    <div className="relative z-10 flex w-full items-center justify-between border-b border-[#CACACA] bg-warm-white px-10 py-7">
      <Link
        href="/admin/dashboard"
        className="absolute left-1/2 -translate-x-1/2 text-5xl font-bold text-cherry-blossom hover:scale-105"
      >
        Stickaroo
      </Link>

      <div className="ml-auto flex items-center gap-8" ref={dropdownRef}>
        <div className="relative">
          {/* Clicking on the grid opens a dropdown for admins to choose between different admin tools */}
          <button onClick={() => setGridOpen(!gridOpen)}>
            <Image
              src="/icons/grid.svg"
              alt="Grid Icon"
              width={30}
              height={30}
              className="pt-1 hover:scale-110"
            />
          </button>

          {gridOpen && (
            <div className="absolute left-1/2 z-50 mt-2 w-48 -translate-x-1/2 rounded-lg border border-grape-jelly bg-lilac shadow-lg">
              {/* Display available options by iterating through the selection values defined above */}
              {adminTables.map((table, idx) => (
                <Link
                  key={idx}
                  href={table.href}
                  className="block border-b border-grape-jelly/50 px-4 py-2 text-white hover:bg-mauve"
                  onClick={() => setGridOpen(false)}
                >
                  {table.name}
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Account */}
        <Link href="/account">
          <Image
            src="/icons/person.svg"
            alt="Account Icon"
            width={22}
            height={22}
            className="hover:scale-110"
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
