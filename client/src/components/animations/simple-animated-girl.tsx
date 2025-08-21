import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export const SimpleAnimatedGirl = ({ className = "" }: { className?: string }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      // Simple floating animation
      gsap.to(containerRef.current, {
        y: -10,
        duration: 2,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1
      });
    }
  }, []);

  return (
    <div ref={containerRef} className={className}>
      <svg
        viewBox="0 0 100 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Simple girl figure */}
        <circle cx="50" cy="35" r="18" fill="#d97706" /> {/* Head */}
        <path d="M32 25c0-15 8-20 18-20s18 5 18 20" fill="#1f2937" /> {/* Hair */}
        <circle cx="45" cy="32" r="2" fill="#1f2937" /> {/* Eye */}
        <circle cx="55" cy="32" r="2" fill="#1f2937" /> {/* Eye */}
        <path d="M45 40c3 3 7 3 10 0" stroke="#dc2626" strokeWidth="1" fill="none" /> {/* Smile */}
        
        <ellipse cx="50" cy="70" rx="15" ry="25" fill="#059669" /> {/* Body */}
        
        {/* Arms - one raised */}
        <circle cx="35" cy="55" r="5" fill="#d97706" /> {/* Left hand raised */}
        <circle cx="65" cy="65" r="4" fill="#d97706" /> {/* Right hand */}
        
        {/* Simple hearts floating around */}
        <path d="M20 20c-1-2 0-3 2-3s3 2 2 3l-2 2-2-2z" fill="#ef4444" opacity="0.7" />
        <path d="M75 45c-1-2 0-3 2-3s3 2 2 3l-2 2-2-2z" fill="#f59e0b" opacity="0.7" />
        
        <text x="50" y="110" textAnchor="middle" fill="#059669" fontSize="8" fontWeight="bold">
          BRAVE
        </text>
      </svg>
    </div>
  );
};