import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-gray-100 mt-24">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--bias-gray)]">
          <p>&copy; {new Date().getFullYear()} BIAS LLC</p>
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
            <Link href="/privacy" className="hover:text-[var(--bias-black)] transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-[var(--bias-black)] transition-colors">Terms</Link>
            <Link href="/support" className="hover:text-[var(--bias-black)] transition-colors">Support</Link>
            <Link href="/contact" className="hover:text-[var(--bias-black)] transition-colors">Contact</Link>
          </div>
          <p className="text-xs text-center sm:text-right">Patent Pending — U.S. Application No. 63/949,099</p>
        </div>
      </div>
    </footer>
  );
}
