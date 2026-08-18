"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { business } from "@/lib/content";
import { PhoneIcon } from "@/components/icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-slate-900 text-white shadow-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
          <span className="flex h-9 w-9 items-center justify-center rounded bg-amber-500 font-bold text-slate-900">
            A
          </span>
          <span className="text-lg font-bold tracking-tight sm:text-xl">
            {business.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-amber-400 ${
                pathname === link.href ? "text-amber-400" : "text-slate-200"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={business.phoneHref}
            className="flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-amber-400"
          >
            <PhoneIcon className="h-4 w-4" />
            {business.phone}
          </a>
        </nav>

        <button
          type="button"
          className="lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? (
              <path d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-slate-700 px-4 pb-4 lg:hidden" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block py-3 text-base font-medium ${
                pathname === link.href ? "text-amber-400" : "text-slate-200"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={business.phoneHref}
            className="mt-2 flex items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-3 font-semibold text-slate-900"
          >
            <PhoneIcon className="h-5 w-5" />
            Call {business.phone}
          </a>
        </nav>
      )}
    </header>
  );
}
