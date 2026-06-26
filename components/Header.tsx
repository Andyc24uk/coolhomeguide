import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import { navLinks, siteConfig } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/88 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-5 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
          <LogoMark />
          <span>
            <span className="block font-serif text-xl font-bold leading-none tracking-normal">{siteConfig.name}</span>
            <span className="hidden text-xs text-ink/68 sm:block">European heat. Practical answers.</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-5 text-sm font-semibold text-ink/78 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-terracotta">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="rounded-full bg-coral px-4 py-2 text-sm font-bold text-white shadow-soft transition hover:bg-terracotta"
        >
          Contact
        </Link>
      </div>
    </header>
  );
}
