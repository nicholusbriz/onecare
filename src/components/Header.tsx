"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavChild = { href: string; label: string };
type NavItem = { label: string; href?: string; children?: NavChild[] };

const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    children: [
      { href: "/about/story", label: "Our Story" },
      { href: "/about/mission", label: "Mission & Vision" },
      { href: "/about/team", label: "Team & Volunteers" },
      { href: "/about/transparency", label: "Transparency & Reports" },
    ],
  },
  {
    label: "Our Work",
    children: [
      { href: "/work/education", label: "Education" },
      { href: "/work/welfare", label: "Welfare" },
      { href: "/work/community", label: "Community" },
      { href: "/work/animals", label: "Animal Rescue" },
      { href: "/impact", label: "Impact & Stories" },
    ],
  },
  {
    label: "Get Involved",
    children: [
      { href: "/donate", label: "Donate" },
      { href: "/volunteer", label: "Volunteer" },
      { href: "/partner", label: "Partner With Us" },
      { href: "/fundraise", label: "Fundraise" },
    ],
  },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

function isChildActive(pathname: string, children?: NavChild[]) {
  return !!children?.some((c) => pathname === c.href || pathname.startsWith(c.href + "/"));
}

const linkClasses = (active: boolean) =>
  `px-1 py-2 text-[15px] font-medium transition-colors duration-200 ${
    active ? "text-gold font-semibold" : "text-white/75 hover:text-white"
  }`;

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [menuClicked, setMenuClicked] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled ? "bg-navy-dark/95 backdrop-blur-xl" : "bg-navy-dark"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 shrink-0" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/onecarefoundation.jpg"
              alt="One Care Foundation logo"
              className="h-9 w-9 sm:h-10 sm:w-10 md:h-12 md:w-12 object-contain"
            />
            <span className="font-heading text-xs sm:text-sm md:text-lg font-bold text-white leading-none whitespace-nowrap">
              One Care Foundation
            </span>
          </Link>

          <nav className="hidden lg:flex flex-1 items-center justify-center gap-8" aria-label="Main">
            {nav.map((item) => {
              if (item.children) {
                const active = isChildActive(pathname, item.children);
                return (
                  <div
                    key={item.label}
                    className="relative group"
                    onMouseLeave={() => setMenuClicked(false)}
                  >
                    <button
                      className={`${linkClasses(active)} flex items-center gap-1 bg-transparent border-0 cursor-pointer`}
                      aria-haspopup="true"
                    >
                      {item.label}
                      <svg
                        width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor"
                        strokeWidth="1.5" aria-hidden
                        className="transition-transform duration-200 group-hover:rotate-180"
                      >
                        <path d="M2 3.5L5 6.5L8 3.5" />
                      </svg>
                    </button>
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50 transition-opacity duration-200 ${
                        menuClicked
                          ? "invisible opacity-0"
                          : "invisible opacity-0 group-hover:visible group-hover:opacity-100 focus-within:visible focus-within:opacity-100"
                      }`}
                    >
                      <div className="bg-navy-dark border border-white/10 rounded-lg shadow-2xl py-2 min-w-48">
                        {item.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            onClick={() => setMenuClicked(true)}
                            className={`block px-4 py-2.5 text-sm transition-colors duration-200 ${
                              pathname === c.href
                                ? "text-gold font-semibold bg-white/5"
                                : "text-white/80 hover:text-gold hover:bg-white/5"
                            }`}
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }
              return (
                <Link key={item.label} href={item.href!} className={linkClasses(pathname === item.href)}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/donate"
              className="hidden lg:inline-flex items-center gap-2 rounded-full bg-gold px-[26px] py-2.5 text-[15px] font-semibold text-navy transition-all duration-200 hover:bg-gold-dark hover:shadow-lg hover:-translate-y-0.5"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              Donate
            </Link>
            <Link
              href="/donate"
              className="lg:hidden inline-flex items-center justify-center rounded-full bg-gold px-3 py-1.5 text-xs sm:text-sm font-semibold text-navy"
            >
              Donate
            </Link>
            <button
              className={`lg:hidden flex h-[38px] w-[38px] items-center justify-center rounded-lg transition-colors ${
                open ? "bg-gold text-navy-dark" : "text-white"
              }`}
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden bg-navy-dark px-4 max-h-[70vh] overflow-y-auto" aria-label="Mobile">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label}>
                <button
                  className="w-full flex items-center justify-center gap-1.5 px-3 py-[18px] text-[15px] font-medium text-white/80"
                  onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                  aria-expanded={openMenu === item.label}
                >
                  {item.label}
                  <svg
                    width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor"
                    strokeWidth="1.5" aria-hidden
                    className={`transition-transform duration-200 ${openMenu === item.label ? "rotate-180" : ""}`}
                  >
                    <path d="M2 3.5L5 6.5L8 3.5" />
                  </svg>
                </button>
                {openMenu === item.label && (
                  <div className="pb-2">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={() => setOpen(false)}
                        className={`block px-3 py-3 text-center text-sm ${
                          pathname === c.href ? "text-gold font-semibold" : "text-white/70"
                        }`}
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href!}
                onClick={() => setOpen(false)}
                className={`block px-3 py-[18px] text-center text-[15px] font-medium ${
                  pathname === item.href ? "text-gold" : "text-white/80"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>
      )}
    </header>
  );
}
