import { seo } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = seo({
  title: "Privacy Policy",
  description: "Privacy policy for Cool Home Guide, covering contact forms, email signup placeholders, analytics, and affiliate links.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">Privacy</p>
      <h1 className="mt-4 font-serif text-4xl font-bold leading-tight sm:text-5xl">Privacy policy</h1>
      <div className="article-body mt-8 text-ink/76">
        <p>
          This privacy policy explains how {siteConfig.name} handles contact details, future email signups, analytics, and affiliate links. Update it whenever new tools, forms, affiliate networks, or hosting services are added.
        </p>
        <h2 className="mt-8 font-serif text-2xl font-bold text-ink">Information you provide</h2>
        <p>
          If you contact the site or join a future email list, you may provide details such as your name, email address, and message. We will use that information only to respond, send requested updates, or manage the relationship.
        </p>
        <h2 className="mt-8 font-serif text-2xl font-bold text-ink">Analytics and cookies</h2>
        <p>
          This site uses Vercel Analytics to understand basic site usage, such as page views and performance signals. Google Search Console may also be used to monitor search visibility and indexing. If cookie banners, advertising pixels, or additional affiliate tracking are added later, this policy should explain what is collected and how visitors can manage preferences.
        </p>
        <h2 className="mt-8 font-serif text-2xl font-bold text-ink">Affiliate links</h2>
        <p>
          Future affiliate links may use tracking parameters or cookies from retailer and affiliate partners. Current product links are placeholders.
        </p>
        <h2 className="mt-8 font-serif text-2xl font-bold text-ink">Contact</h2>
        <p>
          For privacy questions, use the contact details on the contact page.
        </p>
      </div>
    </section>
  );
}
