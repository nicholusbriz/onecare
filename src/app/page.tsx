import Image from "next/image";
import { siteConfig } from "@/lib/site";

export default function HomePage() {
  return (
    <section className="relative flex-1 overflow-hidden bg-gradient-to-b from-navy-dark via-navy to-navy-dark text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-32 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-leaf/10 blur-3xl" />
        <div className="absolute bottom-0 -right-24 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 sm:px-6 py-24 text-center">
        <Image
          src="/brand/onecarefoundation.jpg"
          alt={`${siteConfig.name} logo`}
          width={112}
          height={112}
          className="h-28 w-28 md:h-32 md:w-32 rounded-2xl bg-white p-3 object-contain shadow-2xl ring-1 ring-white/20"
          priority
        />

        <h1 className="mt-8 text-4xl md:text-6xl font-bold !text-white tracking-tight">
          {siteConfig.name}
        </h1>

        <p className="mt-6 max-w-xl text-lg md:text-xl text-white/85 leading-relaxed">
          Every person deserves care, love, and a place to call home.
        </p>

        <p className="mt-4 max-w-xl text-base md:text-lg text-white/65 leading-relaxed">
          We help those who are lost find hope again. We save, we heal, and
          we bring them home.
        </p>

        <div className="mt-8 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-gold/60" aria-hidden />
          <p className="text-gold font-semibold tracking-wide">
            One Heart. One Humanity. One Purpose.
          </p>
          <span className="h-px w-10 bg-gold/60" aria-hidden />
        </div>
      </div>
    </section>
  );
}
