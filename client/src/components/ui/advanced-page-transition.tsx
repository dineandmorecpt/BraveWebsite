import { useEffect, useRef, ReactNode } from 'react';
import { useLocation } from 'wouter';
import { gsap } from 'gsap';

interface AdvancedPageTransitionProps {
  children: ReactNode;
}

const AdvancedPageTransition = ({ children }: AdvancedPageTransitionProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [location] = useLocation();
  const prevLocationRef = useRef(location);

  useEffect(() => {
    if (prevLocationRef.current !== location && containerRef.current && overlayRef.current) {
      // Create timeline for smooth page transitions
      const tl = gsap.timeline();

      // Page exit animation
      tl.to(containerRef.current, {
        opacity: 0,
        scale: 0.95,
        duration: 0.3,
        ease: "power2.inOut"
      })
      // Overlay sweep effect
      .to(overlayRef.current, {
        scaleX: 1,
        transformOrigin: "left center",
        duration: 0.4,
        ease: "power3.inOut"
      }, "-=0.2")
      // Page enter animation
      .set(containerRef.current, {
        scale: 1.05
      })
      .to(overlayRef.current, {
        scaleX: 0,
        transformOrigin: "right center",
        duration: 0.4,
        ease: "power3.inOut"
      })
      .to(containerRef.current, {
        opacity: 1,
        scale: 1,
        duration: 0.4,
        ease: "power2.out"
      }, "-=0.3");

      prevLocationRef.current = location;
    }
  }, [location]);

  useEffect(() => {
    // Initial page load animation
    if (containerRef.current) {
      gsap.fromTo(containerRef.current, 
        {
          opacity: 0,
          y: 30,
          scale: 0.98
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "power2.out",
          delay: 0.1
        }
      );
    }
  }, []);

  return (
    <div className="relative min-h-screen">
      {/* Transition overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-gradient-to-r from-brave-teal to-brave-teal-dark z-50 origin-left"
        style={{ scaleX: 0 }}
      >
        <div className="flex items-center justify-center h-full">
          <div className="text-white text-2xl font-montserrat font-bold opacity-80">
            BRAVE Foundation
          </div>
        </div>
      </div>

      {/* Page content */}
      <div ref={containerRef} className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default AdvancedPageTransition;