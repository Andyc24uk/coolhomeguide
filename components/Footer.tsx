import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import { articles } from "@/content/articles";
import { navLinks, siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <LogoMark className="h-9 w-9" />
            <p className="font-serif text-2xl font-bold">{siteConfig.name}</p>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-6 text-paper/72">{siteConfig.tagline}</p>
          <p className="mt-6 text-xs text-paper/56">Affiliate links may appear on this site. Current product links are placeholders.</p>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-amber">Guides</p>
          <ul className="mt-4 space-y-3 text-sm text-paper/78">
            {articles.slice(0, 5).map((article) => (
              <li key={article.slug}>
                <Link className="hover:text-amber" href={`/${article.slug}`}>
                  {article.h1}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-amber">Site</p>
          <ul className="mt-4 space-y-3 text-sm text-paper/78">
            {[...navLinks, { href: "/affiliate-disclosure", label: "Affiliate Disclosure" }, { href: "/privacy-policy", label: "Privacy Policy" }].map((link) => (
              <li key={link.href}>
                <Link className="hover:text-amber" href={link.href}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
