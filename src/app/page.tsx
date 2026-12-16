import Link from "next/link";

export default function HomePage() {
  return (
    <section className="relative flex-1 bg-bg text-ink flex items-center justify-center">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-24 text-center">
        <p className="text-xl md:text-2xl text-ink leading-relaxed">
          <Link
            href="/"
            className="font-semibold text-navy hover:text-leaf-dark transition-colors"
          >
            One Care Foundation
          </Link>{" "}
          website is still under development,
        </p>
      </div>
    </section>
  );
}
