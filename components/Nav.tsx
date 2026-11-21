"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/writer", label: "Writer" },
  { href: "/study", label: "Study" },
  { href: "/script", label: "Script" },
  { href: "/support", label: "Support" },
];

export function Nav() {
  const pathname = usePathname();
  return (
    <nav className="w-full border-b border-gray-100">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold tracking-tight hover:opacity-70 transition-opacity">BIAS</Link>
        <div className="flex items-center gap-4 sm:gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}
              className={`text-sm tracking-wide transition-colors ${
                pathname === link.href || pathname?.startsWith(link.href + "/")
                  ? "text-[var(--bias-black)] font-medium"
                  : "text-[var(--bias-gray)] hover:text-[var(--bias-black)]"
              }`}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
