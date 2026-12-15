import Link from "next/link";
import { siteConfig } from "@/lib/site";

const exploreLinks = [
  { href: "/about", label: "About us" },
  { href: "/about/story", label: "Our Story" },
  { href: "/impact", label: "Impact & Stories" },
  { href: "/news", label: "News & Updates" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/donate", label: "Donate" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white/80 border-t-2 border-gold">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-12">
        {/* Brand */}
        <div className="md:col-span-5">
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/onecarefoundation.jpg"
              alt="One Care Foundation"
              className="h-16 w-16 object-contain rounded-none bg-white p-1.5 shadow-lg"
            />
            <div>
              <p className="font-heading text-xl font-bold text-white leading-tight">
                One Care
                <span className="block">Foundation</span>
              </p>
              <p className="text-xs text-gold font-semibold tracking-wide uppercase mt-1">
                {siteConfig.motto}
              </p>
            </div>
          </div>
          <p className="text-sm mt-5 max-w-sm leading-relaxed">{siteConfig.heroTagline}</p>
          <p className="text-xs text-white/50 mt-3">
            {siteConfig.registrationNumber
              ? `Registration No. ${siteConfig.registrationNumber}`
              : "Registered charity — registration details available on request"}
          </p>
        </div>

        {/* Explore */}
        <nav className="md:col-span-3" aria-label="Footer">
          <h2 className="text-white text-xs font-semibold tracking-widest uppercase mb-4 !text-white">Explore</h2>
          <ul className="space-y-2.5 text-sm">
            {exploreLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold transition-colors duration-200">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="md:col-span-4">
          <h2 className="text-white text-xs font-semibold tracking-widest uppercase mb-4 !text-white">Contact</h2>
          <ul className="text-sm space-y-2.5">
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-gold transition-colors duration-200 break-all"
              >
                {siteConfig.email}
              </a>
            </li>
            <li className="text-white/70">{siteConfig.location}</li>
          </ul>
          <div className="mt-5 flex gap-5 text-sm">
            <Link href="/privacy" className="text-white/60 hover:text-gold transition-colors duration-200">
              Privacy
            </Link>
            <Link href="/terms" className="text-white/60 hover:text-gold transition-colors duration-200">
              Terms
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>Proudly serving Masajjadi Division, Kampala</p>
        </div>
      </div>
    </footer>
  );
}
