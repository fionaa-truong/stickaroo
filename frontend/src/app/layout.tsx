import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import CustomerNavbar from "../components/navbars/customerNavbar";
import AdminNavbar from "../components/navbars/adminNavbar";
import SellerNavbar from "../components/navbars/sellerNavbar";

// TODO: different navbars depending on the user type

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
        {/* <CustomerNavbar /> */}
        <AdminNavbar />
        {/* <SellerNavbar /> */}
        {children}
      </body>
    </html>
  );
}
