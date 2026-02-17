import React, { useEffect, useState } from 'react';

interface Particle {
    id: number;
    x: number;
    y: number;
    size: number;
    speed: number;
    delay: number;
    opacity: number;
    color: string;
}

const FallingParticles: React.FC = () => {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        const particleCount = 20;
        const newParticles: Particle[] = [];
        const colors = [
            '#EF4444', // Red-500
            '#14B8A6', // Teal-500
            '#06B6D4', // Cyan-500
            '#22C55E', // Green-500
            '#EAB308', // Yellow-500
            '#EC4899', // Pink-500
            '#8B5CF6', // Violet-500
            '#3B82F6', // Blue-500
            '#F97316', // Orange-500
            '#10B981', // Emerald-500
        ];


        for (let i = 0; i < particleCount; i++) {
            newParticles.push({
                id: i,
                x: Math.random() * 100, // %
                y: -20 - Math.random() * 100, // Start above the screen
                size: Math.random() * 30 + 30, // px (30-60px range)
                speed: Math.random() * 5 + 5, // s duration (5-10s range, slower)
                delay: Math.random() * 5, // s delay
                opacity: Math.random() * 0.3 + 0.6, // 0.6 - 0.9 opacity (very visible)
                color: colors[Math.floor(Math.random() * colors.length)],
            });
        }

        setParticles(newParticles);
    }, []);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
            {particles.map((particle) => (
                <div
                    key={particle.id}
                    className="absolute rounded-full shadow-lg border-2 border-white/30"
                    style={{
                        left: `${particle.x}%`,
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        opacity: particle.opacity,
                        animation: `fall ${particle.speed}s linear infinite`,
                        animationDelay: `${particle.delay}s`,
                        top: '-100px', // Initial start position override by animation
                        backgroundColor: particle.color,
                        zIndex: 10,
                    }}
                />
            ))}
            <style>{`
        @keyframes fall {
          0% {
            transform: translateY(-20vh) translateX(0);
          }
          100% {
            transform: translateY(120vh) translateX(20px);
          }
        }
      `}</style>
        </div>
    );
};

export default FallingParticles;
