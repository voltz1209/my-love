import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface MusicPlayerProps {
  autoPlay?: boolean;
  onPlay?: () => void;
}

const MusicPlayer = ({ autoPlay = false, onPlay }: MusicPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [showVolume, setShowVolume] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // JVKE - golden hour
    audioRef.current = new Audio('/audio/golden-hour.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = volume;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (autoPlay && audioRef.current && !isPlaying) {
      playMusic();
    }
  }, [autoPlay]);

  const playMusic = async () => {
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        onPlay?.();
      } catch (error) {
        console.log('Autoplay blocked, waiting for user interaction');
      }
    }
  };

  const togglePlay = async () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await playMusic();
      }
    }
  };

  return (
    <div
      className="fixed bottom-6 right-6 z-50"
      onMouseEnter={() => setShowVolume(true)}
      onMouseLeave={() => setShowVolume(false)}
    >
      <div className="flex items-center gap-3">
        {/* Volume slider */}
        <div
          className={`flex items-center gap-2 bg-card/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-letter transition-all duration-300 ${
            showVolume ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'
          }`}
        >
          <VolumeX className="w-4 h-4 text-muted-foreground" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-20 h-1 bg-secondary rounded-full appearance-none cursor-pointer
                       [&::-webkit-slider-thumb]:appearance-none
                       [&::-webkit-slider-thumb]:w-3
                       [&::-webkit-slider-thumb]:h-3
                       [&::-webkit-slider-thumb]:rounded-full
                       [&::-webkit-slider-thumb]:bg-primary
                       [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <Volume2 className="w-4 h-4 text-muted-foreground" />
        </div>

        {/* Play button */}
        <button
          onClick={togglePlay}
          className={`w-12 h-12 rounded-full flex items-center justify-center
                     transition-all duration-300 shadow-envelope
                     ${isPlaying 
                       ? 'bg-primary text-primary-foreground' 
                       : 'bg-card text-primary hover:bg-secondary'
                     }
                     ${isPlaying ? 'animate-pulse-glow' : ''}`}
          aria-label={isPlaying ? 'Pausar música' : 'Tocar música'}
        >
          <Music className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default MusicPlayer;
