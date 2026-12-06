import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { MUSIC_ASSET_PATH } from '../../config/wedding';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';

/**
 * Unobtrusive floating music toggle pill.
 * Never autoplays; smoothly fades audio in/out only after user interaction.
 * Remains gracefully disabled if no licensed audio asset is configured.
 */
export const MusicToggle: React.FC = () => {
  const { hasAsset, isPlaying, error, toggle } = useAudioPlayer(MUSIC_ASSET_PATH);

  const label = !hasAsset
    ? 'Music muted (no audio file configured)'
    : isPlaying
      ? 'Mute background music'
      : 'Play background music';

  return (
    <div className="fixed bottom-4 right-4 z-30 sm:bottom-6 sm:right-6">
      <button
        type="button"
        onClick={toggle}
        disabled={!hasAsset}
        aria-label={label}
        aria-pressed={isPlaying}
        title={error || label}
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 font-display text-[10px] uppercase tracking-[0.2em] shadow-parchment backdrop-blur-md transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-antique ${
          !hasAsset
            ? 'cursor-not-allowed border-gold-antique/25 bg-ivory-50/80 text-ink-muted opacity-70'
            : isPlaying
              ? 'border-gold-antique bg-burgundy-800/95 text-ivory-50 hover:bg-burgundy-900'
              : 'border-gold-antique/55 bg-ivory-50/95 text-burgundy-900 hover:border-gold-antique hover:bg-champagne-100'
        }`}
      >
        {isPlaying ? (
          <Volume2 className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
        ) : (
          <VolumeX className="h-3.5 w-3.5 text-gold-antique" aria-hidden="true" />
        )}
        <span>{!hasAsset ? 'Music Off' : isPlaying ? 'Music On' : 'Play Music'}</span>
      </button>
    </div>
  );
};
