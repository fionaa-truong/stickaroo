import Link from "next/link";

// enables non-logged in users to easily navigate to sign in and sign up screens
export default function DefaultNavbar() {
  return (
    <div className="relative z-10 flex w-full items-center justify-between border-b border-[#CACACA] bg-warm-white px-10 py-10">
      <Link
        href="/"
        className="absolute left-1/2 -translate-x-1/2 transform text-5xl font-bold text-cherry-blossom transition-transform hover:scale-105"
      >
        Stickaroo
      </Link>

      <div className="ml-auto flex items-center gap-12">
        <Link
          href="/sign-in"
          className="text-xl font-bold text-lilac hover:scale-105"
        >
          Sign In
        </Link>
        <Link
          href="/sign-up"
          className="text-xl font-bold text-lilac hover:scale-105"
        >
          Create an Account
        </Link>
      </div>
    </div>
  );
}
