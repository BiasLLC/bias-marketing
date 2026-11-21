import Link from "next/link";

interface ProductCardProps {
  name: string;
  tagline: string;
  description: string;
  href: string;
  iconSrc?: string;
  cta: string;
  ctaHref: string;
  status: "live" | "testflight" | "coming-soon";
}

export function ProductCard({ name, tagline, description, href, iconSrc, cta, ctaHref, status }: ProductCardProps) {
  return (
    <div className="group rounded-2xl border border-gray-100 p-8 hover:border-gray-200 hover:shadow-sm transition-all duration-300">
      <div className="flex items-start gap-5">
        {iconSrc ? (
          <img src={iconSrc} alt={`${name} icon`} className="w-16 h-16 rounded-[14px] shadow-sm flex-shrink-0" />
        ) : (
          <div className="w-16 h-16 rounded-[14px] bg-[var(--bias-light)] flex-shrink-0 flex items-center justify-center">
            <span className="text-xs text-[var(--bias-gray)] font-mono">icon</span>
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <Link href={href}>
              <h3 className="text-xl font-semibold group-hover:text-[var(--bias-accent)] transition-colors">{name}</h3>
            </Link>
            {status === "testflight" && (
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">TestFlight</span>
            )}
          </div>
          <p className="text-sm text-[var(--bias-gray)] mb-3">{tagline}</p>
          <p className="text-sm text-[var(--bias-black)]/80 leading-relaxed mb-4">{description}</p>
          <a href={ctaHref} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium hover:text-[var(--bias-accent)] transition-colors">
            {cta} <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
}
