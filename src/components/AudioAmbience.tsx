/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect, ChangeEvent } from 'react';
import { Volume2, VolumeX, Music, Play, Pause } from 'lucide-react';

interface AudioAmbienceProps {
  addToast: (msg: string, type: 'success' | 'info') => void;
}

export default function AudioAmbience({ addToast }: AudioAmbienceProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element for background ambiance (Cozy Lofi Jazz)
    // Using a reliable royalty-free audio stream
    audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = volume;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlayback = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      addToast('Ambient music paused', 'info');
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          addToast('Cozy Café Ambience is now playing 🎵', 'success');
        })
        .catch((err) => {
          console.warn('Audio playback prevented by browser autocomplete/gestures:', err);
          addToast('Please click again to allow audio playback', 'info');
        });
    }
  };

  const handleVolumeChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = val;
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <div className="flex items-center gap-2 p-2 rounded-full shadow-lg glass-card text-text-charcoal dark:text-white transition-all hover:scale-105">
        <button
          id="audio-ambience-toggle"
          onClick={togglePlayback}
          className={`p-2.5 rounded-full transition-colors ${
            isPlaying
              ? 'bg-amber-700 text-white animate-pulse'
              : 'hover:bg-gray-200 dark:hover:bg-amber-950/40 text-amber-900 dark:text-amber-200'
          }`}
          title={isPlaying ? 'Pause Cafe Ambience' : 'Play Cafe Ambience'}
        >
          {isPlaying ? <Music className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
        </button>

        {isPlaying && (
          <div className="flex items-center gap-2 pr-3 animate-fade-in">
            <Volume2 className="w-4 h-4 text-amber-700 dark:text-amber-400" />
            <input
              id="audio-volume-slider"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              className="w-16 h-1 bg-amber-200 dark:bg-amber-900 rounded-lg appearance-none cursor-pointer accent-amber-700"
            />
          </div>
        )}
      </div>
    </div>
  );
}
