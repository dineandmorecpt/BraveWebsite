import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";

const WhyGirlsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePosition({ x, y });
      }
    };

    const sectionElement = sectionRef.current;
    if (sectionElement) {
      sectionElement.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
      if (sectionElement) {
        sectionElement.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <div 
      ref={sectionRef}
      className="py-16 bg-brave-light-gray relative overflow-hidden"
    >
      {/* Interactive gradient background that responds to mouse */}
      <div 
        className="absolute inset-0 transition-all duration-700 ease-out pointer-events-none"
        style={{
          background: `radial-gradient(
            circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, 
            rgba(46, 164, 138, 0.1) 0%, 
            transparent 50%
          )`,
        }}
      />
      
      {/* Floating geometric shapes */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className={`absolute transition-all duration-1000 ${
              isVisible ? 'animate-float-custom opacity-10' : 'opacity-0'
            }`}
            style={{
              left: `${15 + (i * 18)}%`,
              top: `${10 + (i % 4) * 25}%`,
              animationDelay: `${i * 0.8}s`,
            }}
          >
            {i % 2 === 0 ? (
              <div className="w-16 h-16 bg-brave-teal rounded-full" />
            ) : (
              <div className="w-12 h-12 bg-brave-orange transform rotate-45" />
            )}
          </div>
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12">
          <div className={`transition-all duration-1200 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">
              Why Focus on Girls?
            </h2>
            <p className="text-lg leading-relaxed mb-6">
              Girls and young women face unique challenges that require targeted support and advocacy. Research shows that investing in girls' education and leadership development creates ripple effects that benefit entire communities.
            </p>
            <p className="text-lg leading-relaxed">
              When girls are empowered with education, leadership skills, and safe spaces to grow, they become powerful agents of change who lift up others around them.
            </p>
          </div>
          
          <div className={`transition-all duration-1200 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`} style={{ transitionDelay: '0.3s' }}>
            <h2 className="text-3xl font-bold mb-8 font-montserrat text-brave-gray">
              Our Approach
            </h2>
            <p className="text-lg leading-relaxed mb-6">
              BRAVE Rock Girl takes a holistic approach to youth development, combining education, mentorship, and advocacy training to create confident, capable leaders.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Our programs are designed to meet young women where they are, providing culturally relevant support that addresses their specific needs and challenges.
            </p>
            <p className="text-lg leading-relaxed">
              Through community partnerships and evidence-based practices, we create sustainable pathways to success for the young women we serve.
            </p>
          </div>
        </div>
        
        <div className={`text-center mt-16 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'}`} style={{ transitionDelay: '0.8s' }}>
          <Link href="/about">
            <Button className="bg-brave-teal hover:bg-brave-teal-dark text-white font-bold py-3 px-8 rounded transition-all duration-300 hover:scale-105 hover:shadow-xl transform">
              Learn About Our Work
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WhyGirlsSection;