import { useCallback, useEffect, useRef, useState } from 'react';

interface AudioPlayerState {
  hasAsset: boolean;
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
  toggle: () => void;
}

const TARGET_VOLUME = 0.42;
const FADE_IN_MS = 750;
const FADE_OUT_MS = 480;

/**
 * Manages optional background wedding instrumental audio with smooth volume fades.
 * Never autoplays; playback begins only upon explicit user interaction.
 */
export function useAudioPlayer(assetPath: string): AudioPlayerState {
  const hasAsset = assetPath.trim().length > 0;
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const cancelFade = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const fadeVolume = useCallback(
    (
      audio: HTMLAudioElement,
      from: number,
      to: number,
      durationMs: number,
      onComplete?: () => void
    ) => {
      cancelFade();
      const startTime = performance.now();

      const step = (now: number) => {
        const progress = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 2);
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(step);
        } else {
          rafRef.current = null;
          onComplete?.();
        }
      };

      rafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  useEffect(() => {
    if (!hasAsset) {
      return;
    }

    const audio = new Audio(assetPath);
    audio.loop = true;
    audio.preload = 'none';
    audio.volume = 0;
    audioRef.current = audio;

    const handleEnded = () => setIsPlaying(false);
    const handleError = () => {
      setIsLoading(false);
      setIsPlaying(false);
      setError('Music track unavailable');
    };

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      cancelFade();
      audio.pause();
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audioRef.current = null;
    };
  }, [assetPath, cancelFade, hasAsset]);

  const toggle = useCallback(async () => {
    if (!hasAsset || !audioRef.current) return;
    const audio = audioRef.current;

    if (isPlaying) {
      fadeVolume(audio, audio.volume, 0, FADE_OUT_MS, () => {
        audio.pause();
        setIsPlaying(false);
      });
      return;
    }

    setError(null);
    setIsLoading(true);
    try {
      audio.volume = 0;
      await audio.play();
      setIsPlaying(true);
      setIsLoading(false);
      fadeVolume(audio, 0, TARGET_VOLUME, FADE_IN_MS);
    } catch {
      setIsLoading(false);
      setIsPlaying(false);
      setError('Unable to play audio');
    }
  }, [fadeVolume, hasAsset, isPlaying]);

  return {
    hasAsset,
    isPlaying,
    isLoading,
    error,
    toggle,
  };
}
