import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useEffect, useRef, useState } from "react";

const WhoWeServeSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div 
      id="who-we-serve" 
      ref={sectionRef}
      className="py-16 bg-white relative overflow-hidden"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-32 h-32 bg-brave-teal opacity-5 rounded-full transition-all duration-1000 ${
              isVisible ? 'animate-float-custom' : 'opacity-0'
            }`}
            style={{
              left: `${10 + (i * 15)}%`,
              top: `${20 + (i % 3) * 30}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center font-montserrat text-brave-gray">
            Who We Serve
          </h2>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <p className={`text-lg leading-relaxed text-center mb-8 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0.3s' }}>
            BRAVE Rock Girl serves young women and girls in communities where they face significant challenges. We focus on creating safe spaces and opportunities for leadership development, education, and advocacy.
          </p>
          <p className={`text-center text-brave-teal font-medium mb-12 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} style={{ transitionDelay: '0.6s' }}>
            Our programs are designed to empower the next generation of female leaders
          </p>
        </div>
        
        <div className={`max-w-4xl mx-auto bg-brave-light-gray p-8 rounded-lg mt-12 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95'}`} style={{ transitionDelay: '0.9s' }}>
          <blockquote className="text-2xl italic text-center text-brave-gray">
            "When we invest in women and girls, we are investing in the people who invest in everyone else."
            <footer className="text-right text-brave-teal mt-4 font-semibold">— Melinda Gates</footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default WhoWeServeSection;