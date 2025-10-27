import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function WatermeloniPissonini() {
  const [rotation, setRotation] = useState(0);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [glitchActive, setGlitchActive] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => (prev + 5) % 360);
      setScale(1 + Math.sin(Date.now() / 200) * 0.2);
      setPosition({
        x: Math.sin(Date.now() / 500) * 20,
        y: Math.cos(Date.now() / 700) * 15
      });
      
      if (Math.random() > 0.95) {
        setGlitchActive(true);
        setTimeout(() => setGlitchActive(false), 100);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    setClicks(prev => prev + 1);
    if (soundEnabled) {
      // Just increment counter since we can't play audio
    }
  };

  const brainrotPhrases = [
    "WATERMELONI PISSONINI",
    "skibidi toilet approved",
    "rizz level: BUSSIN",
    "no cap fr fr",
    "gyatt damn",
    "caught in 4k",
    "it's giving delulu",
    "slay bestie",
    "fanum tax this",
    "sigma grindset"
  ];

  return (
    <div className="w-full h-screen bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 overflow-hidden relative">
      {/* Glitch overlay */}
      {glitchActive && (
        <div className="absolute inset-0 bg-red-500 opacity-30 mix-blend-overlay pointer-events-none" />
      )}
      
      {/* Floating text background */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-white font-black text-2xl animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`
            }}
          >
            {brainrotPhrases[Math.floor(Math.random() * brainrotPhrases.length)]}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full">
        <div
          className={`cursor-pointer transition-all ${glitchActive ? 'blur-sm' : ''}`}
          onClick={handleClick}
          style={{
            transform: `rotate(${rotation}deg) scale(${scale}) translate(${position.x}px, ${position.y}px)`
          }}
        >
          <div className="text-9xl mb-4 filter drop-shadow-2xl animate-bounce">
            🍉
          </div>
        </div>

        <h1 className="text-6xl md:text-8xl font-black text-white mb-4 text-center px-4 drop-shadow-2xl"
            style={{
              textShadow: '0 0 20px #ff00ff, 0 0 40px #00ffff, 0 0 60px #ff00ff',
              animation: 'pulse 0.5s ease-in-out infinite'
            }}>
          WATERMELONI<br/>PISSONINI
        </h1>

        <div className="text-3xl font-bold text-yellow-300 mb-8 drop-shadow-lg">
          {clicks > 0 ? `${clicks} WATERMELONIS BUSSIN` : 'CLICK THE WATERMELONI'}
        </div>

        <div className="flex flex-wrap gap-4 justify-center px-4 max-w-4xl">
          {brainrotPhrases.slice(0, 6).map((phrase, i) => (
            <div
              key={i}
              className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full text-white font-bold text-xl border-4 border-white/50 hover:scale-110 transition-transform cursor-pointer"
              onClick={() => setClicks(prev => prev + Math.floor(Math.random() * 10) + 1)}
            >
              {phrase}
            </div>
          ))}
        </div>

        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="mt-8 p-4 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors"
        >
          {soundEnabled ? <Volume2 className="text-white" size={32} /> : <VolumeX className="text-white" size={32} />}
        </button>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(180deg); }
        }
      `}</style>
    </div>
  );
}
