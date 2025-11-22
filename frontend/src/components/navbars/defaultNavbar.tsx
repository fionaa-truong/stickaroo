import Link from "next/link";

export default function DefaultNavbar() {
  return (
    <div className="relative z-10 flex w-full items-center justify-between border-b border-[#CACACA] bg-warm-white px-10 py-10">
      <Link
        href="/"
        className="absolute left-1/2 -translate-x-1/2 transform text-5xl font-bold text-cherry-blossom transition-transform hover:scale-105"
      >
        Stickaroo
      </Link>
    </div>
  );
}
