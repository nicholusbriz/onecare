export default function HomePage() {
  return (
    <div className="relative flex-1 min-h-[85vh] flex flex-col items-center justify-end overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/brand/onecare3.mp4"
        poster="/brand/onecare1.jpg"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
      />
      <div
        className="absolute inset-0"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(8, 24, 43, 0.22) 0%, rgba(8, 24, 43, 0.45) 55%, rgba(8, 24, 43, 0.78) 100%)",
        }}
      />

      <section className="relative z-10 mx-auto w-full max-w-[850px] px-6 pb-16 md:pb-24 text-center">
        <p className="text-gold font-semibold uppercase text-sm tracking-[0.16em]">
          Launching soon
        </p>
        <h2
          className="mt-4 text-[clamp(2rem,4.5vw,3.4rem)] font-bold leading-[1.15] [text-shadow:0_2px_16px_rgba(0,0,0,0.4)]"
          style={{ color: "#FFFFFF" }}
        >
          One Care Foundation website is launching
        </h2>
        <p className="mt-6 text-base md:text-lg leading-relaxed max-w-[650px] mx-auto text-[rgba(255,255,255,0.92)] [text-shadow:0_1px_12px_rgba(0,0,0,0.4)]">
          We&apos;re putting the finishing touches on our new home on the web.
          Upcoming activities, news, and ways to get involved will all live
          here. Thank you for standing with us.
        </p>
      </section>
    </div>
  );
}
