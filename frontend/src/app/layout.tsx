import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import DefaultNavbar from "../components/navbars/defaultNavbar";
import CustomerNavbar from "../components/navbars/customerNavbar";
import AdminNavbar from "../components/navbars/adminNavbar";
import SellerNavbar from "../components/navbars/sellerNavbar";

import { AuthProvider } from "../components/AuthContext";
import NavbarWrapper from "../components/navbars/NavbarWrapper";

// TODO: different navbars depending on the user type
// if not logged in: default navbar
// else if customer: customer navbar
// etc...

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: "500",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Stickaroo",
  description: "An online sticker marketplace.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable}`}>
      <body className="font-outfit antialiased">
        <AuthProvider>
          <NavbarWrapper />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
