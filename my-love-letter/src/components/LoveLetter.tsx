import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface LoveLetterProps {
  recipientName?: string;
  senderName?: string;
  specialDate?: string;
}

const LoveLetter = ({ 
  recipientName = "Meu Amor",
  senderName = "Seu amor",
  specialDate = "14 de Janeiro de 2026"
}: LoveLetterProps) => {
  const [visibleLines, setVisibleLines] = useState(0);
  const [showSignature, setShowSignature] = useState(false);

  const poemLines = [
    `Para ${recipientName},`,
    "",
    "Você, amor,",
    "é sempre você.",
    "Minha rainha.",
    "",
    "Foi você quem construiu um castelo",
    "dentro da minha mente.",
    "E eu o chamo de castelo",
    "porque você reina sobre cada pensamento meu,",
    "soberana, absoluta,",
    "dona de tudo o que sinto.",
    "",
    "Eu sou o seu poeta",
    "e sempre serei.",
    "Aquele que transforma sentimentos em versos,",
    "que escreve amor nas madrugadas",
    "e fidelidade em cada linha.",
    "",
    "Estarei sempre ao lado da minha rainha,",
    "cedo ou tarde,",
    "com palavras,",
    "com cuidado,",
    "com presença.",
    "",
    "Estarei com você nos dias claros",
    "e também nos dias escuros.",
    "No reinado dos sorrisos",
    "e no reinado das lágrimas.",
    "",
    "Sempre te apoiando,",
    "sempre te defendendo,",
    "sempre te amando.",
    "",
    "Minha rainha é o mais lindo poema",
    "que já existiu.",
    "E o mais bonito de tudo",
    "é que ela nunca se cansa dele.",
    "",
    "E isso me faz feliz",
    "de um jeito que o mundo não explica.",
    "",
    "Que rainha incrível eu escolhi para amar,",
    "para admirar,",
    "para deixar governar meu coração.",
    "",
    "E enquanto eu respirar,",
    "este poeta permanecerá fiel",
    "ao seu reino,",
    "ao seu nome,",
    "ao seu amor.",
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleLines(prev => {
        if (prev >= poemLines.length) {
          clearInterval(timer);
          setTimeout(() => setShowSignature(true), 500);
          return prev;
        }
        return prev + 1;
      });
    }, 200);

    return () => clearInterval(timer);
  }, [poemLines.length]);

  return (
    <div className="w-full max-w-lg mx-auto p-8 md:p-12 gradient-paper paper-texture rounded-lg shadow-letter">
      {/* Decorative header */}
      <div className="flex justify-center mb-8">
        <div className="flex items-center gap-2">
          <div className="w-12 h-px bg-primary/30" />
          <Heart className="w-5 h-5 text-primary fill-primary/30" />
          <div className="w-12 h-px bg-primary/30" />
        </div>
      </div>

      {/* Date */}
      <p className="text-center text-muted-foreground text-sm mb-8 font-elegant italic">
        {specialDate}
      </p>

      {/* Poem content */}
      <div className="space-y-1 min-h-[400px]">
        {poemLines.map((line, index) => (
          <p
            key={index}
            className={`font-cursive text-xl md:text-2xl text-wine leading-relaxed
                       transition-all duration-500 ease-out
                       ${index < visibleLines 
                         ? 'opacity-100 translate-y-0' 
                         : 'opacity-0 translate-y-2'
                       }
                       ${line === "" ? 'h-4' : ''}`}
            style={{
              transitionDelay: `${index * 50}ms`
            }}
          >
            {line}
          </p>
        ))}
      </div>

      {/* Signature */}
      <div 
        className={`mt-12 text-right transition-all duration-700 ease-out
                   ${showSignature 
                     ? 'opacity-100 translate-y-0' 
                     : 'opacity-0 translate-y-4'
                   }`}
      >
        <p className="font-cursive text-2xl text-wine">
          Com todo meu amor,
        </p>
        <p className="font-cursive text-3xl text-primary mt-2">
          {senderName}
        </p>
        <div className="flex justify-end mt-4">
          <Heart className="w-6 h-6 text-primary fill-primary animate-pulse" />
        </div>
      </div>

      {/* Decorative footer */}
      <div className="flex justify-center mt-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-px bg-primary/30" />
          <div className="w-2 h-2 rounded-full bg-primary/30" />
          <div className="w-8 h-px bg-primary/30" />
        </div>
      </div>
    </div>
  );
};

export default LoveLetter;
