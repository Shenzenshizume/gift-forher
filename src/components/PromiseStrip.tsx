type PromiseStripProps = {
  promises: string[];
};

export default function PromiseStrip({ promises }: PromiseStripProps) {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {promises.map((promise) => (
        <article
          key={promise}
          className="romance-panel rounded-[1.75rem] border border-white/55 bg-white/45 p-6 text-center shadow-[0_20px_60px_rgba(190,24,93,0.12)] backdrop-blur"
        >
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-rose-500/75">A promise</p>
          <p className="text-base leading-7 text-rose-950/80">{promise}</p>
        </article>
      ))}
    </section>
  );
}
