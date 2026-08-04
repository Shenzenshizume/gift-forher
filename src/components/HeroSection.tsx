type HeroSectionProps = {
  title: string;
  subtitle: string;
};

export default function HeroSection({ title, subtitle }: HeroSectionProps) {
  return (
    <section className="relative flex min-h-[38vh] flex-col justify-center gap-6 text-center">
      <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/45 px-5 py-2 text-xs uppercase tracking-[0.35em] text-rose-700 shadow-[0_18px_40px_rgba(255,105,180,0.18)] backdrop-blur">
        <span className="text-sm">♥</span>
        For Nicole Missiona
      </div>

      <div className="space-y-5">
        <p className="mx-auto max-w-2xl text-sm uppercase tracking-[0.4em] text-rose-500/90">
          Nicole, I miss you na
        </p>
        <h1 className="font-display text-5xl text-rose-950 sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mx-auto max-w-2xl text-base leading-8 text-rose-900/75 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
