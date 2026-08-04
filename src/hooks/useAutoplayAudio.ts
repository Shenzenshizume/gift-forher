import { useEffect, useRef, useState, type RefObject } from 'react';

type UseAutoplayAudioResult = {
  audioRef: RefObject<HTMLAudioElement>;
  isPlaying: boolean;
  isAutoplayBlocked: boolean;
  playAudio: () => Promise<void>;
  togglePlayback: () => Promise<void>;
};

export function useAutoplayAudio(): UseAutoplayAudioResult {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAutoplayBlocked, setIsAutoplayBlocked] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    audio.volume = 0.42;

    const syncPlaybackState = () => {
      setIsPlaying(!audio.paused);
    };

    const tryPlay = async () => {
      try {
        await audio.play();
        setIsAutoplayBlocked(false);
      } catch {
        setIsAutoplayBlocked(true);
      }
    };

    const onCanPlay = () => {
      void tryPlay();
    };

    audio.addEventListener('play', syncPlaybackState);
    audio.addEventListener('pause', syncPlaybackState);
    audio.addEventListener('ended', syncPlaybackState);

    if (audio.readyState >= 2) {
      void tryPlay();
    } else {
      audio.addEventListener('canplay', onCanPlay, { once: true });
    }

    return () => {
      audio.removeEventListener('play', syncPlaybackState);
      audio.removeEventListener('pause', syncPlaybackState);
      audio.removeEventListener('ended', syncPlaybackState);
      audio.removeEventListener('canplay', onCanPlay);
    };
  }, []);

  const playAudio = async () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    await audio.play();
    setIsAutoplayBlocked(false);
  };

  const togglePlayback = async () => {
    const audio = audioRef.current;

    if (!audio) {
      return;
    }

    if (audio.paused) {
      await playAudio();
      return;
    }

    audio.pause();
  };

  return {
    audioRef,
    isPlaying,
    isAutoplayBlocked,
    playAudio,
    togglePlayback,
  };
}
