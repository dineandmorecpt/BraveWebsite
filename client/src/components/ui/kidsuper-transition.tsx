import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface KidsuperTransitionProps {
  isActive: boolean;
  onComplete: () => void;
  direction?: 'in' | 'out';
}

const KidsuperTransition = ({ isActive, onComplete, direction = 'in' }: KidsuperTransitionProps) => {
  const curtainRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isActive && curtainRef.current) {
      const tl = gsap.timeline({
        onComplete
      });

      if (direction === 'in') {
        // Curtain opens from center
        tl.fromTo(curtainRef.current, 
          {
            clipPath: 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)',
            opacity: 1
          },
          {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            duration: 0.8,
            ease: "power3.inOut"
          }
        )
        // Logo fade in
        .fromTo(logoRef.current,
          {
            opacity: 0,
            scale: 0.8
          },
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            ease: "back.out(1.7)"
          }, "-=0.6")
        // Hold briefly
        .to({}, { duration: 0.8 })
        // Curtain closes to sides
        .to(curtainRef.current, {
          clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)',
          duration: 0.8,
          ease: "power3.inOut"
        });
      }
    }
  }, [isActive, direction, onComplete]);

  if (!isActive) return null;

  return (
    <div 
      ref={curtainRef}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        background: 'linear-gradient(135deg, #0D7377 0%, #14A085 50%, #A27B5C 100%)',
        clipPath: 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)'
      }}
    >
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full" 
          style={{
            backgroundImage: `
              repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,.1) 10px, rgba(255,255,255,.1) 20px),
              repeating-linear-gradient(-45deg, transparent, transparent 10px, rgba(255,255,255,.05) 10px, rgba(255,255,255,.05) 20px)
            `
          }} 
        />
      </div>

      {/* Logo and text */}
      <div ref={logoRef} className="text-center text-white opacity-0">
        <div className="text-4xl md:text-6xl font-montserrat font-bold mb-4 tracking-wider">
          BRAVE
        </div>
        <div className="text-lg md:text-xl font-open-sans opacity-80 tracking-wide">
          Foundation
        </div>
        <div className="w-24 h-1 bg-white mx-auto mt-4 opacity-60"></div>
      </div>
    </div>
  );
};

export default KidsuperTransition;