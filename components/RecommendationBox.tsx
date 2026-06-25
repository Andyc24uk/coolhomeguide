export function RecommendationBox({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-6 rounded-[1.25rem] border border-coral/25 bg-coral/10 p-5">
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta">Practical recommendation</p>
      <div className="mt-2 text-base leading-7 text-ink/82">{children}</div>
    </aside>
  );
}
