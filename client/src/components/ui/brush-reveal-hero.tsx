import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import heroImage from "@assets/home-hero-bg.jpg";

interface BrushRevealHeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

const BrushRevealHero = ({ 
  title, 
  subtitle, 
  ctaText, 
  ctaLink, 
  secondaryCtaText, 
  secondaryCtaLink 
}: BrushRevealHeroProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize with paint effect
    ctx.fillStyle = '#2EA48A'; // brave-teal
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    const draw = (e: MouseEvent) => {
      if (!isDrawing) return;
      
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.moveTo(lastX, lastY);
      ctx.lineTo(x, y);
      ctx.strokeStyle = 'rgba(0,0,0,1)';
      ctx.lineWidth = 80;
      ctx.lineCap = 'round';
      ctx.stroke();

      [lastX, lastY] = [x, y];
      
      // Check if enough has been revealed
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = imageData.data;
      let transparentPixels = 0;
      
      for (let i = 3; i < pixels.length; i += 4) {
        if (pixels[i] === 0) transparentPixels++;
      }
      
      const revealPercentage = transparentPixels / (canvas.width * canvas.height);
      if (revealPercentage > 0.3 && !isRevealed) {
        setIsRevealed(true);
        // Fade out canvas completely
        setTimeout(() => {
          canvas.style.opacity = '0';
        }, 500);
      }
    };

    const startDrawing = (e: MouseEvent) => {
      isDrawing = true;
      const rect = canvas.getBoundingClientRect();
      [lastX, lastY] = [e.clientX - rect.left, e.clientY - rect.top];
    };

    const stopDrawing = () => {
      isDrawing = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      draw(e);
    };

    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);

    // Auto-reveal after 3 seconds if user doesn't interact
    const autoReveal = setTimeout(() => {
      if (!isRevealed) {
        setIsRevealed(true);
        canvas.style.opacity = '0';
      }
    }, 4000);

    return () => {
      canvas.removeEventListener('mousedown', startDrawing);
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseup', stopDrawing);
      canvas.removeEventListener('mouseout', stopDrawing);
      window.removeEventListener('resize', resizeCanvas);
      clearTimeout(autoReveal);
    };
  }, [isRevealed]);

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('${heroImage}')`,
          filter: 'brightness(0.7) contrast(1.1)'
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/50" />
      
      {/* Paint Canvas */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 z-20 cursor-none transition-opacity duration-1000"
        style={{ 
          cursor: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><circle cx="30" cy="30" r="25" fill="rgba(255,255,255,0.8)" stroke="%23ffffff" stroke-width="2"/><text x="30" y="36" text-anchor="middle" font-size="12" fill="%23333">🖌️</text></svg>') 30 30, auto`
        }}
      />
      
      {/* Interactive Hint */}
      {!isRevealed && (
        <div 
          className="absolute z-30 pointer-events-none transition-all duration-300"
          style={{ 
            left: mousePos.x + 20, 
            top: mousePos.y - 20,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <div className="bg-white/90 backdrop-blur-sm px-3 py-2 rounded-lg text-sm font-medium text-brave-gray shadow-lg animate-pulse">
            Paint to reveal ✨
          </div>
        </div>
      )}
      
      {/* Content */}
      <div className={`absolute inset-0 z-10 flex items-center justify-center transition-all duration-1000 ${
        isRevealed ? 'opacity-100 scale-100' : 'opacity-70 scale-95'
      }`}>
        <div className="container mx-auto px-4 text-center">
          <div className={`transform transition-all duration-1000 delay-300 ${
            isRevealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-80'
          }`}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white font-montserrat mb-6 leading-tight">
              {title}
            </h1>
            <p className="text-lg md:text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
              {subtitle}
            </p>
            
            <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center transition-all duration-1000 delay-500 ${
              isRevealed ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-70'
            }`}>
              <Link href={ctaLink} className="group">
                <button className="bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-2xl group-hover:animate-pulse">
                  {ctaText}
                </button>
              </Link>
              
              {secondaryCtaText && secondaryCtaLink && (
                <Link href={secondaryCtaLink} className="group">
                  <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-brave-gray font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 backdrop-blur-sm">
                    {secondaryCtaText}
                  </button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Animation Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`absolute animate-splatter-float opacity-20`}
            style={{
              left: `${10 + (i * 12)}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${4 + (i % 3) * 2}s`,
            }}
          >
            <div 
              className={`w-4 h-4 bg-white rounded-full ${
                i % 3 === 0 ? 'rotate-45' : i % 3 === 1 ? 'rotate-90' : ''
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrushRevealHero;