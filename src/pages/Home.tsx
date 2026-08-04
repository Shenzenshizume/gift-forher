import AmbientDecor from '@/components/AmbientDecor';
import HeroSection from '@/components/HeroSection';
import MusicBadge from '@/components/MusicBadge';
import PoemCard from '@/components/PoemCard';
import PromiseStrip from '@/components/PromiseStrip';
import { useAutoplayAudio } from '@/hooks/useAutoplayAudio';

const poemLines = [
  'Nicole Missiona, you are still lovely when the room is quiet,',
  'still radiant when your heart asks the world to soften its voice.',
  'You do not need to shine on command to be beautiful to me,',
  'because even your silence arrives like pink light through a curtain.',
  'If today gives you no energy, then let today be gentle and slow,',
  'let your tired hands rest, let your breathing be enough.',
  'Be exactly yourself, unpolished, sleepy, honest, and real,',
  'for I am not loving a performance, I am loving you.',
  'So if your smile is quiet, I will stay.',
  'If your steps are heavy, I will stay.',
  'If all you can offer is your presence, I will still stay,',
  'and call it a blessing that I get to be near your heart.',
];

const promises = [
  'You never need to force a brighter version of yourself for me.',
  'Rest is not a flaw. Your low-energy days are worthy of tenderness too.',
  'No matter how soft the day becomes, I will stay and love you through it.',
];

const defaultSong =
  'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

export default function Home() {
  const { audioRef, isPlaying, isAutoplayBlocked, playAudio, togglePlayback } =
    useAutoplayAudio();

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#ffd6eb] px-4 py-6 text-rose-950 sm:px-6 lg:px-8">
      <AmbientDecor />

      <audio ref={audioRef} autoPlay loop preload="auto">
        <source src="/nicole-song.mp3" type="audio/mpeg" />
        <source src={defaultSong} type="audio/mpeg" />
      </audio>

      <div className="relative mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-5xl flex-col justify-center gap-8 rounded-[2.5rem] border border-white/45 bg-white/18 px-5 py-8 shadow-[0_35px_120px_rgba(157,23,77,0.22)] backdrop-blur-2xl sm:px-8 sm:py-10 lg:px-12">
        <HeroSection
          title="For the girl who is always enough"
          subtitle="A pink little place for the days you feel bright, and the days you simply need to breathe and be held by love."
        />

        <PoemCard lines={poemLines} />
        <PromiseStrip promises={promises} />

        <MusicBadge
          isPlaying={isPlaying}
          isAutoplayBlocked={isAutoplayBlocked}
          onStart={playAudio}
          onToggle={togglePlayback}
        />
      </div>
    </main>
  );
}
