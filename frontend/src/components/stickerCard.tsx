type stickerCardProps = {
  stickerName: string;
  stickerUrl: string;
};

export default function StickerCard({
  stickerName,
  stickerUrl,
}: stickerCardProps) {
  return (
    // Displays each sticker design on a uniform card
    <div className="relative h-56 w-48 rounded-2xl bg-baby-pink shadow-md shadow-cherry-blossom">
      <img
        src={stickerUrl}
        alt={stickerName}
        className="h-full w-full object-contain p-2 hover:scale-105"
      />
    </div>
  );
}
