const heartPositions = [
  'left-[8%] top-24',
  'left-[18%] top-[38%]',
  'right-[10%] top-28',
  'right-[18%] top-[52%]',
  'left-[22%] bottom-20',
  'right-[28%] bottom-16',
];

export default function AmbientDecor() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.65),_rgba(255,214,236,0.12)_36%,_transparent_62%)]" />
      <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-pink-200/55 blur-3xl" />
      <div className="absolute right-[-4rem] top-1/3 h-80 w-80 rounded-full bg-fuchsia-300/35 blur-3xl" />
      <div className="absolute bottom-[-5rem] left-1/4 h-96 w-96 rounded-full bg-rose-300/35 blur-3xl" />

      {heartPositions.map((position, index) => (
        <span
          key={position}
          className={`absolute ${position} float-heart text-lg text-white/50`}
          style={{ animationDelay: `${index * 0.8}s` }}
        >
          {index % 2 === 0 ? '♡' : '♥'}
        </span>
      ))}

      <div className="absolute inset-x-0 top-0 h-px bg-white/60" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-rose-200/40 to-transparent" />
    </div>
  );
}
