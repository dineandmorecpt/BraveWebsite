import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";
import { Play, X } from "lucide-react";
import homeHeroBg from "@assets/home-hero-bg.jpg";

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Load hero image
    const img = new Image();
    img.onload = () => setImageLoaded(true);
    img.src = homeHeroBg;
    
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePosition({ x, y });
      }
    };

    const heroElement = heroRef.current;
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove);
      return () => heroElement.removeEventListener('mousemove', handleMouseMove);
    }
  }, []);

  return (
    <div className="relative bg-brave-light-gray">
      {/* KidSuper-inspired animated hero section */}
      <div 
        ref={heroRef}
        className={`relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden transition-all duration-1000 ${
          imageLoaded ? 'bg-gray-200' : 'bg-gradient-to-r from-brave-teal to-brave-teal-dark'
        }`}
        style={{
          backgroundImage: imageLoaded ? `url('${homeHeroBg}')` : 'none',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Interactive animated gradient overlay that follows mouse */}
        <div 
          className="absolute inset-0 transition-all duration-700 ease-out"
          style={{
            background: `
              radial-gradient(
                circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, 
                rgba(46, 164, 138, 0.2) 0%, 
                rgba(0, 108, 86, 0.6) 40%, 
                rgba(0, 0, 0, 0.8) 80%
              )
            `,
          }}
        />
        
        {/* Floating animated particles inspired by KidSuper */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute bg-white rounded-full opacity-20 animate-float-custom"
              style={{
                width: `${2 + Math.random() * 4}px`,
                height: `${2 + Math.random() * 4}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 8}s`,
                animationDuration: `${4 + Math.random() * 6}s`,
              }}
            />
          ))}
        </div>

        {/* Brush stroke reveal effect inspired by KidSuper's mouse interactions */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-40"
          style={{
            background: `radial-gradient(
              circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, 
              transparent 15%, 
              rgba(46, 164, 138, 0.1) 35%,
              transparent 55%
            )`,
            transition: 'background 0.4s ease-out',
          }}
        />

        {/* Main content with staggered reveal animations */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <div className={`transition-all duration-2000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <h1 className="text-4xl md:text-6xl font-bold text-white font-montserrat mb-6">
              <span 
                className="inline-block animate-slide-up-custom opacity-0" 
                style={{ 
                  animationDelay: '0.3s',
                  animationFillMode: 'forwards'
                }}
              >
                Empowering
              </span>
              <span 
                className="inline-block animate-slide-up-custom text-brave-teal-light ml-4 opacity-0" 
                style={{ 
                  animationDelay: '0.6s',
                  animationFillMode: 'forwards'
                }}
              >
                Girls
              </span>
              <span 
                className="block animate-slide-up-custom mt-2 opacity-0" 
                style={{ 
                  animationDelay: '0.9s',
                  animationFillMode: 'forwards'
                }}
              >
                Through Education
              </span>
            </h1>
            
            <p 
              className={`text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto transition-all duration-1500 ease-out opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`} 
              style={{ animationDelay: '1.2s', animationFillMode: 'forwards' }}
            >
              BRAVE Rock Girl empowers young women to lead, advocate, and create positive change in their communities
            </p>
            
            <div 
              className={`flex flex-wrap justify-center gap-4 transition-all duration-1500 ease-out opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`} 
              style={{ animationDelay: '1.6s', animationFillMode: 'forwards' }}
            >
              <Link href="#who-we-serve">
                <Button className="bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded transition-all duration-300 hover:scale-105 hover:shadow-xl animate-pulse-glow-custom">
                  Learn More
                </Button>
              </Link>
              <Link href="/donate">
                <Button 
                  variant="outline" 
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-brave-teal font-bold py-3 px-8 rounded transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  Get Involved
                </Button>
              </Link>
            </div>

            {/* Interactive video play button with KidSuper-style hover effect */}
            <div 
              className={`mt-12 opacity-0 ${isVisible ? 'animate-fade-in-up' : ''}`}
              style={{ animationDelay: '2s', animationFillMode: 'forwards' }}
            >
              <button 
                onClick={() => setIsVideoModalOpen(true)}
                className="group bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-6 transition-all duration-500 text-white hover:scale-110 hover:rotate-3 transform"
                aria-label="Play video"
              >
                <Play className="h-6 w-6 group-hover:scale-125 transition-transform duration-300" />
              </button>
              <p className="text-white mt-3 group-hover:text-brave-teal-light transition-colors">Watch our story</p>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden animate-scale-in">
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
              <h3 className="text-xl font-bold font-montserrat text-brave-gray">
                Watch Our Story
              </h3>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors hover:rotate-90 transform duration-300"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            
            <div className="relative w-full h-0 pb-[56.25%]">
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