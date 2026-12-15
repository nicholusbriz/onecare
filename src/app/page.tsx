import Image from "next/image";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <section className="bg-navy text-white flex-1 flex items-center justify-center">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-24 text-center">
        <Image
          src="/brand/onecarefoundation.jpg"
          alt={`${siteConfig.name} logo`}
          width={96}
          height={96}
          className="mx-auto h-24 w-24 object-contain"
          priority
        />
        <h1 className="mt-6 text-3xl md:text-5xl font-bold !text-white">
          {siteConfig.name}
        </h1>
        <p className="mt-6 text-lg text-white/80 leading-relaxed">
          Every person deserves care, love, and a place to call home.
        </p>
        <p className="mt-4 text-lg text-white/80 leading-relaxed">
          We help those who are lost find hope again. We save, we heal, and
          we bring them home.
        </p>
        <p className="mt-6 text-gold font-semibold">
          One Heart. One Humanity. One Purpose.
        </p>
        <p className="mt-6 text-white/70">
          Our new app and our next activities are coming soon. Thank you for
          standing with us.
        </p>
      </div>
    </section>
  );
}
