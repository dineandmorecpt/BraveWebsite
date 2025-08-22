import { Button } from "@/components/ui/button";
import { Play, X } from "lucide-react";
import { Link } from "wouter";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import AnimatedIllustration from "@/components/common/animated-illustration";
import homeBgImage from "@assets/about-hero-bg.jpg";
import empoweredWoman from "@assets/generated_images/Empowered_young_African_woman_69ac71d9.png";
import dancingGirl from "@assets/generated_images/Dancing_girl_celebration_illustration_f53ac5cd.png";


const HeroSection = () => {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setImageLoaded(true);
    img.src = homeBgImage;
  }, []);

  useEffect(() => {
    if (imageLoaded && heroRef.current) {
      // GSAP animation timeline for hero section
      const tl = gsap.timeline();
      
      // Animate title with stagger effect
      if (titleRef.current) {
        gsap.set(titleRef.current, { opacity: 0, y: 50 });
        tl.to(titleRef.current, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
        }, 0.3);
      }

      // Animate subtitle
      if (subtitleRef.current) {
        gsap.set(subtitleRef.current, { opacity: 0, y: 30 });
        tl.to(subtitleRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
        }, 0.6);
      }

      // Animate buttons with slight stagger
      if (buttonsRef.current) {
        const buttons = buttonsRef.current.children;
        gsap.set(buttons, { opacity: 0, y: 30, scale: 0.9 });
        tl.to(buttons, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: "back.out(1.7)",
          stagger: 0.1,
        }, 0.9);
      }
    }
  }, [imageLoaded]);

  return (
    <div ref={heroRef} className="relative bg-brave-light-gray">
      {/* Hero background image showing BRAVE participants in authentic group discussion */}
      <div 
        className={`h-[60vh] md:h-[70vh] bg-cover bg-center transition-all duration-500 ${
          imageLoaded ? 'bg-gray-200' : 'bg-gradient-to-r from-brave-teal to-brave-teal-dark'
        }`}
        style={{ 
          backgroundImage: imageLoaded ? `url('${homeBgImage}')` : 'none', 
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center relative z-10">
            <h1 
              ref={titleRef}
              className="text-4xl md:text-6xl font-bold text-white font-montserrat mb-6"
            >
              Empowering Girls Through Education
            </h1>
            <p 
              ref={subtitleRef}
              className="text-xl md:text-2xl text-white mb-8 max-w-3xl mx-auto"
            >
              BRAVE Rock Girl empowers young women to lead, advocate, and create positive change in their communities
            </p>
            <div ref={buttonsRef} className="flex flex-wrap justify-center gap-4">
              <Link href="/programmes">
                <Button 
                  className="bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded transition-all duration-300 transform hover:scale-105 hover:shadow-lg group relative overflow-hidden"
                >
                  <span className="relative z-10">Learn More</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-brave-teal-dark to-brave-teal opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Button>
              </Link>
              <Link href="/donate">
                <Button 
                  variant="outline" 
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-brave-teal font-bold py-3 px-8 rounded transition-all duration-300 transform hover:scale-105 hover:shadow-lg group relative overflow-hidden"
                >
                  <span className="relative z-10">Get Involved</span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </Button>
              </Link>
            </div>
            <div className="mt-12 relative">
              <button 
                onClick={() => setIsVideoModalOpen(true)}
                className="bg-white bg-opacity-20 hover:bg-opacity-30 rounded-full p-4 transition-all duration-300 text-white hover:scale-110 transform animate-pulse group"
                style={{ animationDuration: '2s' }}
                aria-label="Play video"
              >
                <Play className="h-5 w-5 group-hover:scale-125 transition-transform" />
              </button>
              <p className="text-white mt-2 animate-bounce" style={{ animationDuration: '3s' }}>Watch our story</p>
              
              {/* Floating decorative elements around video button */}
              <div className="absolute -top-8 -left-8 w-3 h-3 bg-brave-orange rounded-full animate-ping opacity-50" style={{ animationDuration: '2s' }}></div>
              <div className="absolute -bottom-6 -right-6 w-4 h-4 bg-brave-teal rounded-full animate-pulse opacity-40" style={{ animationDuration: '3s' }}></div>
              <div className="absolute top-2 -right-12 w-2 h-2 bg-white rounded-full animate-bounce opacity-60" style={{ animationDuration: '2.5s' }}></div>
            </div>
          </div>
        </div>
        
        {/* Enhanced floating background elements for more life */}
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-brave-orange rounded-full animate-ping opacity-20" style={{ animationDuration: '3s' }}></div>
        <div className="absolute top-3/4 right-1/3 w-6 h-6 bg-brave-teal rounded-full animate-pulse opacity-30" style={{ animationDuration: '4s' }}></div>
        <div className="absolute top-1/2 left-1/6 w-3 h-3 bg-white rounded-full animate-bounce opacity-40" style={{ animationDuration: '2.5s' }}></div>
        <div className="absolute bottom-1/4 right-1/4 w-5 h-5 bg-brave-orange/30 rounded-full animate-pulse opacity-25" style={{ animationDuration: '5s' }}></div>
        <div className="absolute top-1/3 right-1/6 w-2 h-2 bg-white rounded-full animate-ping opacity-30" style={{ animationDuration: '3.5s' }}></div>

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