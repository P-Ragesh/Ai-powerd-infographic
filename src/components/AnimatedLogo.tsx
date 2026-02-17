import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface AnimatedLogoProps {
    className?: string;
}

const AnimatedLogo: React.FC<AnimatedLogoProps> = ({ className = "text-xl font-bold text-primary tracking-tight" }) => {
    const logoRef = useRef<(HTMLSpanElement | null)[]>([]);
    const text = "Infovid";

    useEffect(() => {
        // Reset the refs array to ensure it matches the current render
        logoRef.current = logoRef.current.slice(0, text.length);

        const ctx = gsap.context(() => {
            gsap.from(logoRef.current, {
                opacity: 0,
                x: -20,
                duration: 0.6,
                stagger: 0.08,
                ease: "power3.out",
                delay: 0.2 // Small delay to let page load slightly
            });
        });

        return () => ctx.revert();
    }, []);

    return (
        <span className={`inline-flex ${className}`}>
            {text.split("").map((letter, index) => (
                <span
                    key={index}
                    ref={(el) => { logoRef.current[index] = el }}
                    className="inline-block"
                >
                    {letter}
                </span>
            ))}
        </span>
    );
};

export default AnimatedLogo;
