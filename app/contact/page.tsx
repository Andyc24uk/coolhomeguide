import { seo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = seo({
  title: "Contact",
  description: "Contact Cool Home Guide about cooling guides, affiliate partnerships, and future installation quote matching.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">Contact</p>
      <h1 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">Contact {siteConfig.name}</h1>
      <div className="article-body mt-8 text-ink/76">
        <p>
          For reader questions, affiliate partnerships, and future installation quote matching enquiries, use the contact details below.
        </p>
        <p>
          Email:
          <br />
          <a className="font-bold text-terracotta hover:text-ink" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </p>
      </div>
      <form className="mt-8 grid gap-4 rounded-[1.5rem] border border-ink/10 bg-white/70 p-5 shadow-soft" action="#">
        <div>
          <label className="text-sm font-bold" htmlFor="name">
            Name
          </label>
          <input id="name" className="mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral" />
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor="email">
            Email
          </label>
          <input id="email" type="email" className="mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral" />
        </div>
        <div>
          <label className="text-sm font-bold" htmlFor="message">
            Message
          </label>
          <textarea id="message" rows={5} className="mt-2 w-full rounded-xl border border-ink/15 bg-white px-4 py-3 outline-none focus:border-coral" />
        </div>
        <button type="button" className="rounded-full bg-ink px-6 py-3 font-bold text-paper hover:bg-terracotta">
          Contact form coming soon
        </button>
      </form>
    </section>
  );
}
