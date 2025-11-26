"use client";

import { useAuth } from "../AuthContext";

import DefaultNavbar from "./defaultNavbar";
import CustomerNavbar from "./customerNavbar";
import SellerNavbar from "./sellerNavbar";
import AdminNavbar from "./adminNavbar";

export default function NavbarWrapper() {
  const { user } = useAuth();

  if (!user) {
    return <DefaultNavbar />;
  }

  if (user.user_type === "CUSTOMER") {
    return <CustomerNavbar />;
  }

  if (user.user_type === "SELLER") {
    return <SellerNavbar />;
  }

  if (user.user_type === "ADMIN") {
    return <AdminNavbar />;
  }

  return <DefaultNavbar />;
}
