export function Signup() {
  return (
    <section className="thermal-band rounded-[2rem] border border-ink/10 p-6 shadow-soft sm:p-8">
      <div className="grid gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta">Heatwave notes</p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-ink lg:whitespace-nowrap">Get the next practical cooling guide</h2>
          <p className="mt-3 max-w-2xl leading-7 text-ink/72">
            A short seasonal email is planned for heatwave checklists, window setup notes, and product updates. The form is intentionally parked until the mailing list is connected.
          </p>
        </div>
        <form className="flex flex-col gap-3 sm:flex-row lg:mt-16" action="#">
          <label className="sr-only" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            type="email"
            placeholder="Email signup coming soon"
            className="min-h-12 flex-1 rounded-full border border-ink/15 bg-white px-5 text-ink outline-none focus:border-coral"
            disabled
          />
          <button className="min-h-12 rounded-full bg-ink px-6 font-bold text-paper hover:bg-terracotta" type="button">
            Coming soon
          </button>
        </form>
      </div>
    </section>
  );
}
