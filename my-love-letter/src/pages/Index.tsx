import { useState } from 'react';
import EnvelopeAnimation from '../components/EnvelopeAnimation';
import FloatingHearts from '../components/FloatingHearts';
import MusicPlayer from '../components/MusicPlayer';

const Index = () => {
  const [letterOpened, setLetterOpened] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);

  const handleEnvelopeOpen = () => {
    setLetterOpened(true);
  };

  return (
    <div className="min-h-screen gradient-romantic relative overflow-hidden">
      {/* Floating hearts background */}
      <FloatingHearts />

      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft radial gradient overlay */}
        <div 
          className="absolute inset-0 opacity-50"
          style={{
            background: 'radial-gradient(circle at 30% 20%, hsl(var(--rose) / 0.3) 0%, transparent 50%)',
          }}
        />
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(circle at 70% 80%, hsl(var(--gold) / 0.2) 0%, transparent 40%)',
          }}
        />
      </div>

      {/* Main content */}
      <main className="relative z-20 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Title - only show before opening */}
        {!letterOpened && (
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="font-cursive text-4xl md:text-6xl text-wine mb-4">
              Uma carta para você
            </h1>
            <div className="flex items-center justify-center gap-3">
              <div className="w-16 h-px bg-primary/30" />
              <span className="text-gold text-2xl">♥</span>
              <div className="w-16 h-px bg-primary/30" />
            </div>
          </div>
        )}

        {/* Letter opened title */}
        {letterOpened && (
          <div className="text-center mb-8 animate-fade-in-up">
            <h2 className="font-cursive text-3xl md:text-4xl text-wine">
              Com carinho, para você
            </h2>
          </div>
        )}

        {/* Envelope / Letter */}
        <EnvelopeAnimation onOpen={handleEnvelopeOpen} />
      </main>

      {/* Music player */}
      <MusicPlayer 
        autoPlay={letterOpened && !musicStarted}
        onPlay={() => setMusicStarted(true)}
      />

      {/* Footer decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none opacity-30"
        style={{
          background: 'linear-gradient(to top, hsl(var(--rose) / 0.3), transparent)',
        }}
      />
    </div>
  );
};

export default Index;
