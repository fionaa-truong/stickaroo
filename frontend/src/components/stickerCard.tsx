import Image from "next/image";

type stickerCardProps = {
  stickerName: string;
  stickerUrl: string;
};

export default function StickerCard({
  stickerName,
  stickerUrl,
}: stickerCardProps) {
  return (
    <div className="relative h-56 w-48 rounded-2xl bg-baby-pink shadow-md shadow-cherry-blossom">
      <Image
        src={stickerUrl}
        alt={stickerName}
        fill
        className="object-contain p-2 hover:scale-105"
      />
    </div>
  );
}
