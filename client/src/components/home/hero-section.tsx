import { Button } from "@/components/ui/button";
import { Play, X, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import homeBgImage from "@assets/home-hero-bg.jpg";

const HeroSection = () => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setImageLoaded(true);
    img.src = homeBgImage;
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePos({
          x: ((e.clientX - rect.left) / rect.width) * 100,
          y: ((e.clientY - rect.top) / rect.height) * 100,
        });
      }
    };

    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove);
      return () => hero.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return (
    <div 
      ref={heroRef}
      className="relative bg-brave-light-gray overflow-hidden cursor-brush"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Interactive Background Gradient */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-brave-teal/30 via-transparent to-brave-teal-dark/20 transition-all duration-700"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, 
            rgba(46, 164, 138, 0.4) 0%, 
            rgba(46, 164, 138, 0.1) 40%, 
            transparent 70%)`
        }}
      />
      
      {/* Hero background image showing BRAVE participants in authentic group discussion */}
      <div 
        className={`h-[60vh] md:h-[70vh] bg-cover bg-center transition-all duration-700 ${
          imageLoaded ? 'bg-gray-200' : 'bg-gradient-to-r from-brave-teal to-brave-teal-dark'
        } ${isHovered ? 'scale-105' : 'scale-100'}`}
        style={{ 
          backgroundImage: imageLoaded ? `url('${homeBgImage}')` : 'none', 
          backgroundPosition: "center",
          filter: isHovered ? 'brightness(1.1) contrast(1.1)' : 'brightness(1) contrast(1)'
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          {/* Floating Paint Splatters */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute animate-splatter-float opacity-20"
                style={{
                  left: `${15 + (i * 15)}%`,
                  top: `${20 + (i % 2) * 30}%`,
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: `${4 + (i % 2) * 2}s`,
                }}
              >
                <div className="w-6 h-6 bg-white rounded-full transform rotate-45" />
              </div>
            ))}
          </div>
          <div className="container mx-auto px-4 text-center">
            <div className="relative z-20">
              <h1 className={`text-4xl md:text-6xl font-bold text-white font-montserrat mb-6 transition-all duration-700 ${
                isHovered ? 'scale-105 text-shadow-lg' : 'scale-100'
              }`}>
                Empowering Girls Through Education
                <Sparkles className={`inline-block ml-4 transition-all duration-500 ${
                  isHovered ? 'animate-spin text-yellow-300' : 'text-white/70'
                }`} size={32} />
              </h1>
              <p className={`text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto transition-all duration-500 ${
                isHovered ? 'transform translate-y-1' : ''
              }`}>
                BRAVE Rock Girl empowers young women to lead, advocate, and create positive change in their communities
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="#who-we-serve">
                  <Button 
                    className="bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded transition-all duration-300 transform hover:scale-110 hover:shadow-2xl hover:rotate-1"
                  >
                    Learn More
                  </Button>
                </Link>
                <Link href="/donate">
                  <Button 
                    variant="outline" 
                    className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-brave-teal font-bold py-3 px-8 rounded transition-all duration-300 transform hover:scale-110 hover:shadow-2xl hover:-rotate-1"
                  >
                    Get Involved
                  </Button>
                </Link>
              </div>
            </div>
            <div className="mt-12">
              <button 
                onClick={() => setIsVideoModalOpen(true)}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-4 transition duration-300 text-white"
                aria-label="Play video"
              >
                <Play className="h-5 w-5" />
              </button>
              <p className="text-white mt-2">Watch our story</p>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
              <h3 className="text-xl font-bold font-montserrat text-brave-gray">
                Watch Our Story
              </h3>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="relative w-full h-0 pb-[56.25%]"> {/* 16:9 aspect ratio */}
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/BPxpXvaCf28?autoplay=1"
                title="BRAVE Foundation Story"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HeroSection;