import { ReactNode, useEffect, useRef, useState } from "react";
import { gsap } from 'gsap';

interface PageTransitionWrapperProps {
  children: ReactNode;
  location: string;
}

const PageTransitionWrapper = ({ children, location }: PageTransitionWrapperProps) => {
  const [displayLocation, setDisplayLocation] = useState(location);
  const containerRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline>();

  useEffect(() => {
    if (location !== displayLocation && containerRef.current) {
      // Create smooth exit animation
      timelineRef.current = gsap.timeline({
        onComplete: () => {
          setDisplayLocation(location);
          // Smooth enter animation
          gsap.fromTo(
            containerRef.current,
            {
              opacity: 0,
              y: 30,
              scale: 0.98,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.6,
              ease: 'power2.out',
            }
          );
        }
      });

      timelineRef.current.to(containerRef.current, {
        opacity: 0,
        y: -20,
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.in',
      });
    }
  }, [location, displayLocation]);

  useEffect(() => {
    // Initial page load animation
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power2.out',
        }
      );
    }
  }, [displayLocation]);

  useEffect(() => {
    return () => {
      // Cleanup timeline on unmount
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      key={displayLocation}
      className="w-full h-full"
    >
      {children}
    </div>
  );
};

export default PageTransitionWrapper;