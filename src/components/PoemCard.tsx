type PoemCardProps = {
  lines: string[];
};

export default function PoemCard({ lines }: PoemCardProps) {
  return (
    <section className="romance-panel relative overflow-hidden rounded-[2rem] border border-white/55 bg-white/50 px-6 py-10 shadow-[0_28px_80px_rgba(163,47,119,0.18)] backdrop-blur-xl sm:px-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.55),_transparent_60%)]" />

      <div className="relative">
        <div className="mb-8 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.35em] text-rose-500/80">
          <span className="h-px w-10 bg-rose-300" />
          A poem for your quiet days
          <span className="h-px w-10 bg-rose-300" />
        </div>

        <div className="space-y-4 text-center text-lg leading-9 text-rose-950/88 sm:text-[1.45rem] sm:leading-[2.7rem]">
          {lines.map((line, index) => (
            <p
              key={line}
              className="poem-line font-display"
              style={{ animationDelay: `${0.5 + index * 0.12}s` }}
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
