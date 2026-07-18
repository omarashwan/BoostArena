import { useMemo, useEffect, useState } from 'react';

export function ParticleBackground() {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setMouseX((e.clientX / window.innerWidth - 0.5) * 20);
        setMouseY((e.clientY / window.innerHeight - 0.5) * 20);
      });
    };
    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const particles = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 5,
        duration: Math.random() * 10 + 8,
        opacity: Math.random() * 0.4 + 0.1,
        depth: Math.random() * 0.5 + 0.5,
      })),
    []
  );

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="absolute inset-0 bg-dot-pattern opacity-20" />
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-neon-blue animate-float"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            opacity: p.opacity,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            boxShadow: '0 0 6px rgba(59, 130, 246, 0.5)',
            transform: `translate(${mouseX * p.depth}px, ${mouseY * p.depth}px)`,
            transition: 'transform 0.3s ease-out',
          }}
        />
      ))}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] animate-pulse-glow"
        style={{ transform: `translate(${mouseX * 0.3}px, ${mouseY * 0.3}px)`, transition: 'transform 0.5s ease-out' }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px] animate-pulse-glow"
        style={{ animationDelay: '1.5s', transform: `translate(${-mouseX * 0.3}px, ${-mouseY * 0.3}px)`, transition: 'transform 0.5s ease-out' }}
      />
      <div
        className="absolute top-1/2 right-0 w-80 h-80 bg-neon-cyan/10 rounded-full blur-[100px] animate-pulse-glow"
        style={{ animationDelay: '3s', transform: `translate(${mouseX * 0.2}px, ${-mouseY * 0.2}px)`, transition: 'transform 0.5s ease-out' }}
      />
    </div>
  );
}
