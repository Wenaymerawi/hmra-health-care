"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Cross } from "lucide-react";

const NAV_LINKS = [
  { href: "/symptom-checker", label: "ምልክት መለያ" },
  { href: "/treatment-hub", label: "የመድኀኒት መረጃ" },
  { href: "/lab-guide", label: "የላብራቶሪ መመሪያ" },
  { href: "/pharmacy-corner", label: "የፋርማሲ መድረክ" },
  { href: "/about", label: "ስለ እኛ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-navy-950/95 backdrop-blur border-b border-gold-500/20">
      <div className="max-w-6xl mx-auto px-5 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="grid place-items-center w-9 h-9 rounded-full bg-gold-500/10 border border-gold-500/40 text-gold-400 group-hover:bg-gold-500/20 transition-colors">
            <Cross size={18} strokeWidth={2.5} />
          </span>
          <span className="font-display font-bold text-lg tracking-tight text-gold-400">
            Hmra <span className="text-white">Health Care</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/80 hover:text-gold-400 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="ምናሌ ክፈት"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-gold-500/20 bg-navy-900 px-5 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-white/90 hover:text-gold-400 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
