import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-terracotta">404</p>
      <h1 className="mt-4 font-serif text-5xl font-bold">This page has drifted out the window.</h1>
      <p className="mt-4 text-ink/70">Try the start-here guide or head back to the homepage.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 font-bold text-paper hover:bg-terracotta">
        Go home
      </Link>
    </section>
  );
}
