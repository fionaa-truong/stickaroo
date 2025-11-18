import Link from "next/link";

export default function SignOut() {
  return (
    <div className="animate-gradient flex h-screen items-center justify-center bg-gradient-to-r from-chewed-gum via-cherry-blossom to-taffy">
      <div className="flex w-2/3 max-w-xl flex-col items-center justify-center gap-6 rounded-3xl bg-warm-white p-20 drop-shadow-lg">
        <h1 className="text-center text-4xl font-extrabold text-mauve">
          Goodbye for now!
        </h1>

        <div className="flex flex-col items-center justify-center gap-5 text-lg text-lilac">
          <p>You've successfully signed out of you account.</p>
          <div className="flex flex-row items-center gap-6">
            <Link href="/sign-in">
              <button className="rounded-2xl bg-baby-pink px-6 py-3 shadow-lg shadow-cherry-blossom hover:scale-105 hover:bg-lilac hover:text-white hover:shadow-mauve">
                Sign back in
              </button>
            </Link>
            <Link href="/">
              <button className="rounded-2xl bg-baby-pink px-6 py-3 shadow-lg shadow-cherry-blossom hover:scale-105 hover:bg-lilac hover:text-white hover:shadow-mauve">
                Browse available stickers
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
