import Image from "next/image";

const imageUrl = "https://cdn.feed-the-beast.com/assets/website/banners/sb4_merch.webp";

export default function Home() {
  return (
    <div className="">
      <Image src={imageUrl} alt={`Store Ad`} width={1200} height={200} />
    </div>
  );
}
