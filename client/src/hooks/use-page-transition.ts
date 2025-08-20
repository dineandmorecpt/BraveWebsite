import { useRef, useCallback, useState } from 'react';
import { gsap } from 'gsap';
import { useLocation } from 'wouter';

export const usePageTransition = () => {
  const [, setLocation] = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const transitionRef = useRef<HTMLDivElement>(null);

  const navigateWithTransition = useCallback((path: string) => {
    if (isTransitioning) return; // Prevent multiple transitions
    
    setIsTransitioning(true);

    // Create KidSuper-style transition overlay
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-50 flex items-center justify-center';
    overlay.style.background = 'linear-gradient(135deg, hsl(174, 81%, 39%) 0%, hsl(174, 70%, 30%) 50%, hsl(24, 100%, 70%) 100%)';
    overlay.style.clipPath = 'polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)';
    
    // Add content to overlay
    overlay.innerHTML = `
      <div class="text-center text-white opacity-0" id="transition-content">
        <div class="text-4xl md:text-6xl font-montserrat font-bold mb-4 tracking-wider">BRAVE</div>
        <div class="text-lg md:text-xl font-open-sans opacity-80 tracking-wide">Foundation</div>
        <div class="w-24 h-1 bg-white mx-auto mt-4 opacity-60"></div>
      </div>
    `;
    
    document.body.appendChild(overlay);
    const content = overlay.querySelector('#transition-content');

    // KidSuper-inspired animation timeline
    const tl = gsap.timeline({
      onComplete: () => {
        setIsTransitioning(false);
        document.body.removeChild(overlay);
      }
    });
    
    // Curtain opens from center
    tl.to(overlay, {
      clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
      duration: 0.7,
      ease: "power3.inOut"
    })
    // Logo appears with bounce effect
    .to(content, {
      opacity: 1,
      scale: 1,
      duration: 0.5,
      ease: "back.out(1.7)"
    }, "-=0.5")
    // Fade out page content
    .to('.page-content', {
      opacity: 0,
      scale: 0.95,
      duration: 0.4,
      ease: "power2.inOut"
    }, "-=0.3")
    // Navigate to new page
    .call(() => {
      setLocation(path);
    })
    // Brief pause
    .to({}, { duration: 0.3 })
    // Curtain closes to left
    .to(overlay, {
      clipPath: 'polygon(-100% 0%, 0% 0%, 0% 100%, -100% 100%)',
      duration: 0.7,
      ease: "power3.inOut"
    })
    // Fade in new content
    .to('.page-content', {
      opacity: 1,
      scale: 1,
      duration: 0.5,
      ease: "power2.out"
    }, "-=0.4");

  }, [setLocation, isTransitioning]);

  return { navigateWithTransition, transitionRef, isTransitioning };
};