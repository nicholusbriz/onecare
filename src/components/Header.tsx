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
  `relative px-3 py-2 text-sm transition-colors duration-200 ${
    active ? "text-gold font-semibold" : "text-white/80 hover:text-gold"
  } after:absolute after:left-3 after:right-3 after:bottom-1 after:h-0.5 after:bg-gold after:transition-transform after:duration-200 after:origin-left ${
    active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100"
  }`;

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [menuClicked, setMenuClicked] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";
  const solid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`${
        isHome ? (scrolled ? "fixed top-0 inset-x-0" : "absolute top-0 inset-x-0") : "sticky top-0"
      } z-40 transition-colors duration-300 ${
        isHome
          ? scrolled
            ? "bg-navy/40 backdrop-blur-xl border-b border-gold/50"
            : ""
          : "bg-navy border-b border-gold"
      }`}
    >
      {!solid && (
        <div
          className="absolute inset-0 bg-gradient-to-b from-navy/50 via-navy/15 to-transparent pointer-events-none"
          aria-hidden
        />
      )}
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="relative flex items-center h-16 shrink-0" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/onecarefoundation.jpg"
              alt="One Care Foundation logo"
              className="absolute left-0 top-2 h-16 w-16 md:h-20 md:w-20 object-contain rounded-none bg-white p-1.5 shadow-2xl"
            />
            <span className="font-heading text-xl font-bold text-white leading-tight ml-20 md:ml-24">
              One Care
              <span className="block">Foundation</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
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
                      className={`absolute left-0 top-full pt-2 z-50 transition-opacity duration-200 ${
                        menuClicked
                          ? "invisible opacity-0"
                          : "invisible opacity-0 group-hover:visible group-hover:opacity-100 focus-within:visible focus-within:opacity-100"
                      }`}
                    >
                      <div className="bg-navy border border-white/10 rounded-lg shadow-2xl py-2 min-w-48">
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
            <Link
              href="/donate"
              className="ml-3 bg-gold text-navy font-semibold text-sm px-5 py-2.5 rounded hover:bg-gold-dark transition-colors"
            >
              Donate <span aria-hidden>→</span>
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/donate"
              className="lg:hidden bg-gold text-navy font-semibold text-sm px-4 py-2 rounded hover:bg-gold-dark transition-colors"
            >
              Donate <span aria-hidden>→</span>
            </Link>
            <button
              className="lg:hidden p-2 text-white"
              aria-expanded={open}
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-white/10 bg-navy px-4 py-3 max-h-[70vh] overflow-y-auto" aria-label="Mobile">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label}>
                <button
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded text-sm text-white/80"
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
                  <div className="pl-4 pb-1">
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        onClick={() => setOpen(false)}
                        className={`block px-3 py-2 rounded text-sm ${
                          pathname === c.href ? "text-gold font-semibold bg-white/10" : "text-white/70"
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
                className={`block px-3 py-2.5 rounded text-sm ${
                  pathname === item.href ? "text-gold font-semibold bg-white/10" : "text-white/80"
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
