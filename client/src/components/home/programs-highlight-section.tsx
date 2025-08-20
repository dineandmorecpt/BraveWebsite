import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const ProgramsHighlightSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const pageLinks = [
    { name: "About", path: "/about" },
    { name: "Programs", path: "/programs" },
    { name: "Impact", path: "/impact" },
    { name: "Events", path: "/events" },
    { name: "Donate", path: "/donate" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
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
      ref={sectionRef}
      className="py-12 bg-brave-teal relative overflow-hidden"
    >
      {/* Animated wave pattern background */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-full h-2 bg-white opacity-5 transition-all duration-2000 ${
              isVisible ? 'animate-float-custom' : 'opacity-0'
            }`}
            style={{
              top: `${20 + i * 20}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: '8s',
              transform: `translateX(${i % 2 === 0 ? '-100%' : '100%'})`,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-wrap justify-center gap-4">
          {pageLinks.map((link, index) => (
            <Link key={link.path} href={link.path}>
              <div
                className={`group relative transition-all duration-700 ease-out ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 0.2}s` }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <span className="inline-flex items-center py-6 px-6 text-white hover:text-brave-teal-light font-montserrat font-semibold transition-all duration-300 cursor-pointer bg-white bg-opacity-10 rounded-lg hover:bg-opacity-20 hover:scale-105 transform">
                  <span className="group-hover:scale-110 transition-transform duration-300">
                    {link.name}
                  </span>
                  <ArrowRight 
                    className={`ml-2 h-4 w-4 transition-all duration-300 transform ${
                      hoveredIndex === index ? 'translate-x-2 scale-125' : ''
                    }`} 
                  />
                </span>
                
                {/* Animated underline */}
                <div 
                  className={`absolute bottom-0 left-0 h-1 bg-white transition-all duration-300 ${
                    hoveredIndex === index ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgramsHighlightSection;