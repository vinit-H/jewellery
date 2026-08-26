import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

export const GoldParticles: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate subtle luxury golden sparkles
    const generated: Particle[] = Array.from({ length: 24 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1.5,
      duration: Math.random() * 4 + 3,
      delay: Math.random() * 3,
      opacity: Math.random() * 0.6 + 0.2,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-[#DFBE82] blur-[0.5px]"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animation: `floatParticle ${p.duration}s ease-in-out ${p.delay}s infinite alternate`,
            boxShadow: '0 0 6px rgba(223, 190, 130, 0.8)',
          }}
        />
      ))}
      <style>{`
        @keyframes floatParticle {
          0% {
            transform: translateY(0px) scale(0.8);
            opacity: 0.1;
          }
          50% {
            opacity: 0.8;
            transform: translateY(-15px) scale(1.2);
          }
          100% {
            transform: translateY(-30px) scale(0.9);
            opacity: 0.2;
          }
        }
      `}</style>
    </div>
  );
};
