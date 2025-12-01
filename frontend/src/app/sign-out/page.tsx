"use client";

import Link from "next/link";
import Image from "next/image";
import { useAuth } from "../../components/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SignOut() {
  const { logout } = useAuth();
  const router = useRouter();

  // use the logout function from the authenticator
  useEffect(() => {
    logout();
  }, [logout, router]);

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-chewed-gum via-cherry-blossom to-taffy">
      <Image
        src="/overlay.svg"
        alt="overlay"
        fill
        className="absolute z-0 mt-20 object-cover"
      />
      <div className="z-10 flex w-2/3 max-w-xl flex-col items-center justify-center gap-6 rounded-3xl bg-warm-white p-20 drop-shadow-lg">
        <h1 className="text-center text-4xl font-extrabold text-mauve">
          Goodbye for now!
        </h1>

        <div className="flex flex-col items-center justify-center gap-5 text-lg text-lilac">
          <p>You've successfully signed out of you account.</p>
          <Link href="/sign-in">
            <button className="rounded-2xl bg-baby-pink px-6 py-3 text-mauve shadow-lg shadow-taffy hover:scale-105 hover:bg-lilac hover:text-white hover:shadow-mauve">
              Sign back in
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
