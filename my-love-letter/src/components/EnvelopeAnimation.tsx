import { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import LoveLetter from './LoveLetter';

interface EnvelopeAnimationProps {
  onOpen?: () => void;
}

const EnvelopeAnimation = ({ onOpen }: EnvelopeAnimationProps) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const handleClick = () => {
    if (isOpened || isOpening) return;
    
    setIsOpening(true);
    onOpen?.();
    
    // Timing for animations
    setTimeout(() => {
      setIsOpened(true);
    }, 800);
    
    setTimeout(() => {
      setShowLetter(true);
    }, 1200);
  };

  if (showLetter) {
    return (
      <div className="animate-fade-in-up">
        <LoveLetter />
      </div>
    );
  }

  return (
    <div 
      className={`relative cursor-pointer perspective-1000 ${!isOpening ? 'animate-envelope-breathe' : ''}`}
      onClick={handleClick}
    >
      {/* Sparkles decoration */}
      <Sparkles 
        className={`absolute -top-4 -right-4 w-6 h-6 text-gold animate-sparkle
                   ${isOpening ? 'opacity-0' : 'opacity-100'}`}
        style={{ animationDelay: '0.5s' }}
      />
      <Sparkles 
        className={`absolute -bottom-2 -left-4 w-5 h-5 text-gold animate-sparkle
                   ${isOpening ? 'opacity-0' : 'opacity-100'}`}
        style={{ animationDelay: '1s' }}
      />

      {/* Glow effect */}
      <div 
        className={`absolute inset-0 rounded-lg blur-xl transition-opacity duration-500
                   ${isOpening ? 'opacity-0' : 'opacity-100'}`}
        style={{
          background: 'radial-gradient(circle, hsl(var(--gold) / 0.2) 0%, transparent 70%)',
        }}
      />

      {/* Envelope container */}
      <div className="relative w-72 h-48 md:w-96 md:h-64 preserve-3d shadow-envelope rounded-lg overflow-hidden">
        
        {/* Envelope back */}
        <div className="absolute inset-0 gradient-envelope rounded-lg" />
        
        {/* Envelope body/pocket */}
        <div 
          className="absolute inset-0 bg-rose rounded-lg"
          style={{
            clipPath: 'polygon(0 30%, 50% 60%, 100% 30%, 100% 100%, 0 100%)',
          }}
        />

        {/* Letter inside (visible when opening) */}
        <div 
          className={`absolute left-1/2 -translate-x-1/2 w-[85%] h-[70%] bottom-[10%]
                     gradient-paper rounded shadow-letter
                     transition-all duration-700 ease-out
                     ${isOpening ? 'translate-y-[-120%] opacity-100' : 'translate-y-0 opacity-0'}`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <Heart className="w-8 h-8 text-primary/30" />
          </div>
        </div>

        {/* Envelope flap (top triangle) */}
        <div 
          className={`absolute top-0 left-0 right-0 h-1/2 origin-top preserve-3d
                     ${isOpening ? 'animate-envelope-flap' : ''}`}
        >
          {/* Flap front */}
          <div 
            className="absolute inset-0 gradient-envelope backface-hidden rounded-t-lg"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            }}
          />
          {/* Flap back (inside) */}
          <div 
            className="absolute inset-0 bg-rose-light backface-hidden rounded-t-lg"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              transform: 'rotateX(180deg)',
            }}
          />
        </div>

        {/* Wax seal */}
        <div 
          className={`absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 z-10
                     w-14 h-14 md:w-16 md:h-16 rounded-full
                     flex items-center justify-center
                     shadow-lg transition-all duration-500
                     ${isOpening ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
          style={{
            background: 'linear-gradient(145deg, hsl(var(--wine)) 0%, hsl(var(--wine-light)) 100%)',
          }}
        >
          <Heart className="w-6 h-6 md:w-8 md:h-8 text-primary-foreground fill-primary-foreground/50" />
        </div>

        {/* Shimmer effect */}
        <div 
          className={`absolute inset-0 pointer-events-none animate-shimmer rounded-lg
                     ${isOpening ? 'opacity-0' : 'opacity-100'}`}
        />
      </div>

      {/* Call to action text */}
      <p 
        className={`text-center mt-6 font-elegant text-muted-foreground text-lg italic
                   transition-all duration-500
                   ${isOpening ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}
      >
        Toque para abrir...
      </p>
    </div>
  );
};

export default EnvelopeAnimation;
