import { useEffect, useState } from "react";

interface InteractiveCursorProps {
  className?: string;
}

const InteractiveCursor = ({ className = "" }: InteractiveCursorProps) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    let moveTimeout: NodeJS.Timeout;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setIsMoving(true);
      
      clearTimeout(moveTimeout);
      moveTimeout = setTimeout(() => {
        setIsMoving(false);
      }, 100);
    };

    document.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(moveTimeout);
    };
  }, []);

  return (
    <div
      className={`fixed pointer-events-none z-50 mix-blend-difference ${className}`}
      style={{
        left: mousePos.x,
        top: mousePos.y,
        transform: 'translate(-50%, -50%)',
      }}
    >
      {/* Main cursor circle */}
      <div 
        className={`w-6 h-6 bg-brave-teal rounded-full transition-all duration-200 ${
          isMoving ? 'scale-150 opacity-60' : 'scale-100 opacity-40'
        }`}
      />
      
      {/* Trail circles */}
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className={`absolute w-3 h-3 bg-brave-teal rounded-full transition-all duration-300 ${
            isMoving ? 'scale-75 opacity-30' : 'scale-50 opacity-20'
          }`}
          style={{
            left: `${-8 - (i * 4)}px`,
            top: `${-6 + (i * 2)}px`,
            animationDelay: `${i * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
};

export default InteractiveCursor;