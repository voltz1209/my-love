import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface HeartParticle {
  id: number;
  x: number;
  size: number;
  duration: number;
  delay: number;
}

const FloatingHearts = () => {
  const [hearts, setHearts] = useState<HeartParticle[]>([]);

  useEffect(() => {
    const createHeart = () => {
      const newHeart: HeartParticle = {
        id: Date.now() + Math.random(),
        x: Math.random() * 100,
        size: Math.random() * 16 + 12,
        duration: Math.random() * 8 + 10,
        delay: Math.random() * 2,
      };

      setHearts(prev => [...prev, newHeart]);

      setTimeout(() => {
        setHearts(prev => prev.filter(h => h.id !== newHeart.id));
      }, (newHeart.duration + newHeart.delay) * 1000);
    };

    // Create initial hearts
    for (let i = 0; i < 5; i++) {
      setTimeout(createHeart, i * 600);
    }

    // Continue creating hearts
    const interval = setInterval(createHeart, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute animate-float-heart"
          style={{
            left: `${heart.x}%`,
            bottom: '-50px',
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`,
          }}
        >
          <Heart
            className="text-primary/40 fill-primary/20 shadow-heart"
            style={{
              width: heart.size,
              height: heart.size,
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;
