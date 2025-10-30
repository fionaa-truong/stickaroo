import Image from "next/image";

export default function Navbar() {
  return (
    <div className="flex w-full items-center justify-between border-b border-[#CACACA] py-5">
      <h1 className="text-cherry-blossom flex-1 pl-56 text-center text-5xl font-bold">
        Stickaroo
      </h1>
      <div className="flex gap-10">
        <Image
          src="/icons/orders.svg"
          alt="Orders Icon"
          width={30}
          height={30}
          className="hover:scale-110"
        />
        <Image
          src="/icons/shopping_cart.svg"
          alt="Cart Icon"
          width={26}
          height={26}
          className="hover:scale-110"
        />
        <Image
          src="/icons/person.svg"
          alt="Account Icon"
          width={22}
          height={22}
          className="mr-8 hover:scale-110"
        />
      </div>
    </div>
  );
}
