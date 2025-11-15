import Link from "next/link";

// temp landing page
// TODO: replace temporary components with customer landing page
// TODO: Landing page steps
// 1. use a 3 column grid
// 2. create a card component that takes in props (image src, product name, seller, price) and cart icon (static)
// 3. pass in props in another file

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* TEMP navigation*/}
      <Link href="/admin/view-users">view users</Link>
      <Link href="/sign-up">sign up</Link>
      <Link href="/admin/view-products">view products</Link>
    </div>
  );
}
