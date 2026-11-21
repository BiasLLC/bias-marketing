import Link from "next/link";
import type { ReactNode } from "react";
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return <div className="max-w-3xl mx-auto px-6 py-16 sm:py-24">
    <h1 className="text-4xl font-semibold tracking-tight mb-3">{title}</h1>
    <p className="text-sm text-[var(--bias-gray)]">Effective November 20, 2026</p>

    <nav aria-label="Legal pages" className="flex flex-wrap gap-x-5 gap-y-3 text-sm mt-7 mb-10 underline underline-offset-4">
      <Link href="/privacy">Privacy</Link><Link href="/terms">Terms of Use</Link><Link href="/eula">App License</Link><Link href="/subscriptions">Purchases &amp; Subscriptions</Link><Link href="/privacy-choices">Privacy Choices</Link><Link href="/support">Support</Link>
    </nav>
    <article className="prose text-base text-[var(--bias-black)]/85 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:mb-2 [&_ul]:list-disc [&_ul]:pl-6">{children}</article>
  </div>;
}
