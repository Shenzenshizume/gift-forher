import { Heart, Pause, Play, Volume2 } from 'lucide-react';

type MusicBadgeProps = {
  isPlaying: boolean;
  isAutoplayBlocked: boolean;
  onToggle: () => Promise<void>;
  onStart: () => Promise<void>;
};

export default function MusicBadge({
  isPlaying,
  isAutoplayBlocked,
  onToggle,
  onStart,
}: MusicBadgeProps) {
  const actionLabel = isPlaying ? 'Pause song' : 'Play song';

  return (
    <section className="romance-panel flex flex-col gap-5 rounded-[1.75rem] border border-white/55 bg-white/50 p-6 shadow-[0_20px_70px_rgba(190,24,93,0.15)] backdrop-blur sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-rose-100/80 px-4 py-2 text-xs uppercase tracking-[0.3em] text-rose-600">
          <Volume2 className="h-4 w-4" />
          Music for her
        </div>
        <p className="text-lg text-rose-950">
          {isAutoplayBlocked
            ? 'Your browser wants one soft tap before the song can wrap around her.'
            : 'A gentle background song is set to stay with the page and loop.'}
        </p>
        <p className="text-sm leading-6 text-rose-900/70">
          Drop a file named{' '}
          <span className="rounded-full bg-rose-100 px-2 py-1 font-mono text-xs text-rose-700">
            nicole-song.mp3
          </span>{' '}
          into the{' '}
          <span className="rounded-full bg-rose-100 px-2 py-1 font-mono text-xs text-rose-700">
            public
          </span>{' '}
          folder later if you want to replace the default instrumental.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {isAutoplayBlocked ? (
          <button
            type="button"
            onClick={() => void onStart()}
            className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-rose-700"
          >
            <Heart className="h-4 w-4" />
            Start the song
          </button>
        ) : null}

        <button
          type="button"
          aria-label={actionLabel}
          onClick={() => void onToggle()}
          className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white/80 px-5 py-3 text-sm font-medium text-rose-700 transition hover:border-rose-300 hover:bg-white"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {actionLabel}
        </button>
      </div>
    </section>
  );
}
