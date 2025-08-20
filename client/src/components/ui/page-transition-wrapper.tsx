import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";

interface PageTransitionWrapperProps {
  children: React.ReactNode;
  className?: string;
}

const PageTransitionWrapper = ({ children, className = "" }: PageTransitionWrapperProps) => {
  const [location] = useLocation();
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setMousePos({ x, y });
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [location]);

  return (
    <div
      ref={containerRef}
      className={`relative cursor-brush ${className}`}
      style={{
        background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, 
          rgba(46, 164, 138, 0.05) 0%, 
          transparent 50%)`
      }}
    >
      {/* Floating splatter elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className={`absolute animate-splatter-float`}
            style={{
              left: `${10 + (i * 8)}%`,
              top: `${15 + (i % 4) * 20}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${6 + (i % 3) * 2}s`,
            }}
          >
            <div 
              className={`w-3 h-3 bg-brave-teal rounded-full opacity-10 ${
                i % 3 === 0 ? 'rotate-45' : i % 3 === 1 ? 'rotate-90' : ''
              }`}
            />
          </div>
        ))}
      </div>

      {/* Main content with reveal animation */}
      <div 
        className={`relative z-10 transition-all duration-700 ease-out ${
          isLoaded ? 'brush-reveal-enter' : 'opacity-0'
        }`}
      >
        {children}
      </div>
    </div>
  );
};

export default PageTransitionWrapper;