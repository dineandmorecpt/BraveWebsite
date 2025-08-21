import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Floating books for education theme
export const FloatingBooks = ({ className = "" }: { className?: string }) => {
  const containerRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const books = containerRef.current.querySelectorAll('.floating-book');
      
      books.forEach((book, index) => {
        gsap.to(book, {
          y: -15 + (index * 5),
          rotation: 2 - (index * 1),
          duration: 3 + (index * 0.5),
          ease: "power2.inOut",
          yoyo: true,
          repeat: -1
        });
      });
    }
  }, []);

  return (
    <svg
      ref={containerRef}
      className={className}
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Book 1 */}
      <g className="floating-book">
        <rect x="20" y="30" width="25" height="35" rx="2" fill="#059669" />
        <rect x="22" y="32" width="21" height="31" rx="1" fill="white" opacity="0.9" />
        <line x1="24" y1="38" x2="40" y2="38" stroke="#059669" strokeWidth="1.5" />
        <line x1="24" y1="43" x2="38" y2="43" stroke="#059669" strokeWidth="1" />
        <line x1="24" y1="47" x2="41" y2="47" stroke="#059669" strokeWidth="1" />
      </g>
      
      {/* Book 2 */}
      <g className="floating-book">
        <rect x="50" y="25" width="25" height="35" rx="2" fill="#fbbf24" />
        <rect x="52" y="27" width="21" height="31" rx="1" fill="white" opacity="0.9" />
        <line x1="54" y1="33" x2="70" y2="33" stroke="#fbbf24" strokeWidth="1.5" />
        <line x1="54" y1="38" x2="68" y2="38" stroke="#fbbf24" strokeWidth="1" />
        <line x1="54" y1="42" x2="71" y2="42" stroke="#fbbf24" strokeWidth="1" />
      </g>
      
      {/* Book 3 */}
      <g className="floating-book">
        <rect x="80" y="35" width="25" height="35" rx="2" fill="#dc2626" />
        <rect x="82" y="37" width="21" height="31" rx="1" fill="white" opacity="0.9" />
        <line x1="84" y1="43" x2="100" y2="43" stroke="#dc2626" strokeWidth="1.5" />
        <line x1="84" y1="48" x2="98" y2="48" stroke="#dc2626" strokeWidth="1" />
        <line x1="84" y1="52" x2="101" y2="52" stroke="#dc2626" strokeWidth="1" />
      </g>
      
      {/* Small sparkles */}
      <circle cx="15" cy="20" r="2" fill="#fbbf24" opacity="0.6" />
      <circle cx="110" cy="25" r="1.5" fill="#059669" opacity="0.7" />
      <circle cx="45" cy="15" r="1" fill="#dc2626" opacity="0.5" />
    </svg>
  );
};

// Hearts for community theme
export const FloatingHearts = ({ className = "" }: { className?: string }) => {
  const containerRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      const hearts = containerRef.current.querySelectorAll('.floating-heart');
      
      hearts.forEach((heart, index) => {
        gsap.to(heart, {
          y: -10 - (index * 3),
          scale: 1.1 + (index * 0.05),
          duration: 2 + (index * 0.3),
          ease: "power2.inOut",
          yoyo: true,
          repeat: -1,
          delay: index * 0.2
        });
      });
    }
  }, []);

  return (
    <svg
      ref={containerRef}
      className={className}
      viewBox="0 0 100 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Hearts */}
      <g className="floating-heart">
        <path d="M25 35c-3-6 0-12 6-12s9 6 6 12l-6 6-6-6z" fill="#ef4444" opacity="0.8" />
      </g>
      <g className="floating-heart">
        <path d="M55 25c-2-4 0-8 4-8s6 4 4 8l-4 4-4-4z" fill="#f59e0b" opacity="0.7" />
      </g>
      <g className="floating-heart">
        <path d="M75 40c-2-4 0-8 4-8s6 4 4 8l-4 4-4-4z" fill="#ef4444" opacity="0.6" />
      </g>
      <g className="floating-heart">
        <path d="M15 50c-1.5-3 0-6 3-6s4.5 3 3 6l-3 3-3-3z" fill="#059669" opacity="0.7" />
      </g>
      <g className="floating-heart">
        <path d="M80 15c-1.5-3 0-6 3-6s4.5 3 3 6l-3 3-3-3z" fill="#fbbf24" opacity="0.8" />
      </g>
    </svg>
  );
};