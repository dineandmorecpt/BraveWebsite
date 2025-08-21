import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Confident young woman - main hero illustration
export const EmpoweredGirl = ({ className = "" }: { className?: string }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const floatingRef = useRef<SVGGElement>(null);
  const sparkleRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (svgRef.current && floatingRef.current && sparkleRef.current) {
      // Gentle floating animation
      gsap.to(floatingRef.current, {
        y: -8,
        duration: 3,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1
      });
      
      // Twinkling sparkle effect
      gsap.to(sparkleRef.current.children, {
        opacity: 0.3,
        duration: 1.5,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.3
      });
    }
  }, []);

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="glowGradient" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      
      {/* Background glow */}
      <circle cx="100" cy="100" r="90" fill="url(#glowGradient)" opacity="0.4" />
      
      <g ref={floatingRef}>
        {/* Head */}
        <circle cx="100" cy="80" r="28" fill="#c2663f" />
        
        {/* Hair */}
        <path
          d="M72 65c0-20 12-30 28-30s28 10 28 30c8-5 15-2 18 8-2 15-8 25-15 35-8 8-20 10-31 8s-22-5-28-15c-5-15-5-30 0-36z"
          fill="#1f2937"
        />
        
        {/* Face features */}
        <ellipse cx="90" cy="76" rx="3" ry="4" fill="#1f2937" />
        <ellipse cx="110" cy="76" rx="3" ry="4" fill="#1f2937" />
        <circle cx="91" cy="74" r="1" fill="white" />
        <circle cx="111" cy="74" r="1" fill="white" />
        
        {/* Confident smile */}
        <path d="M88 88c6 8 12 8 18 0" stroke="#dc2626" strokeWidth="2" fill="none" strokeLinecap="round" />
        
        {/* Body */}
        <ellipse cx="100" cy="135" rx="32" ry="40" fill="#fbbf24" />
        
        {/* Arms raised in victory pose */}
        <ellipse cx="75" cy="115" rx="8" ry="15" fill="#c2663f" transform="rotate(-25 75 115)" />
        <ellipse cx="125" cy="115" rx="8" ry="15" fill="#c2663f" transform="rotate(25 125 115)" />
        <circle cx="70" cy="105" r="6" fill="#c2663f" />
        <circle cx="130" cy="105" r="6" fill="#c2663f" />
      </g>
      
      {/* Floating sparkles */}
      <g ref={sparkleRef}>
        <path d="M40 50l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" fill="#059669" opacity="0.8" />
        <path d="M160 60l1.5 4.5h4.5l-3.5 3 1.5 4.5-3.5-3-3.5 3 1.5-4.5-3.5-3h4.5z" fill="#fbbf24" opacity="0.7" />
        <path d="M50 140l1 3h3l-2.5 2 1 3-2.5-2-2.5 2 1-3-2.5-2h3z" fill="#ef4444" opacity="0.6" />
        <path d="M150 135l1 3h3l-2.5 2 1 3-2.5-2-2.5 2 1-3-2.5-2h3z" fill="#059669" opacity="0.7" />
      </g>
    </svg>
  );
};

// Learning girl for programmes section
export const LearningGirl = ({ className = "" }: { className?: string }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const bookRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (svgRef.current && bookRef.current) {
      gsap.to(bookRef.current, {
        y: -5,
        rotation: 2,
        duration: 2.5,
        ease: "power2.inOut",
        yoyo: true,
        repeat: -1
      });
    }
  }, []);

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="0 0 200 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Girl figure reading */}
      <circle cx="100" cy="70" r="25" fill="#c2663f" />
      <path d="M75 55c0-18 10-25 25-25s25 7 25 25c5-10 8-15 12-10-3 12-6 20-10 25-6 5-15 6-22 5s-16-3-20-10c-3-10-3-18-10-10z" fill="#1f2937" />
      <ellipse cx="88" cy="66" rx="2.5" ry="3" fill="#1f2937" />
      <ellipse cx="112" cy="66" rx="2.5" ry="3" fill="#1f2937" />
      <circle cx="89" cy="64" r="0.8" fill="white" />
      <circle cx="113" cy="64" r="0.8" fill="white" />
      <path d="M92 78c4 6 8 6 12 0" stroke="#dc2626" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      
      {/* Body sitting position */}
      <ellipse cx="100" cy="125" rx="28" ry="35" fill="#059669" />
      
      {/* Arms holding book */}
      <ellipse cx="82" cy="110" rx="6" ry="12" fill="#c2663f" />
      <ellipse cx="118" cy="110" rx="6" ry="12" fill="#c2663f" />
      
      {/* Book being held */}
      <g ref={bookRef}>
        <rect x="85" y="100" width="30" height="20" rx="2" fill="#fbbf24" />
        <rect x="87" y="102" width="26" height="16" rx="1" fill="white" opacity="0.9" />
        <line x1="89" y1="106" x2="109" y2="106" stroke="#fbbf24" strokeWidth="1" />
        <line x1="89" y1="110" x2="107" y2="110" stroke="#fbbf24" strokeWidth="0.8" />
        <line x1="89" y1="114" x2="111" y2="114" stroke="#fbbf24" strokeWidth="0.8" />
      </g>
    </svg>
  );
};

// Community circle for about section  
export const CommunityCircle = ({ className = "" }: { className?: string }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const circleRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (svgRef.current && circleRef.current) {
      gsap.to(circleRef.current, {
        rotation: 360,
        duration: 20,
        ease: "none",
        repeat: -1
      });
    }
  }, []);

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g ref={circleRef}>
        <circle cx="100" cy="100" r="25" fill="#059669" />
        <text x="100" y="108" textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
          BRAVE
        </text>
        
        {/* Surrounding figures */}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i * 45) * (Math.PI / 180);
          const x = 100 + Math.cos(angle) * 60;
          const y = 100 + Math.sin(angle) * 60;
          
          return (
            <g key={i}>
              <circle cx={x} cy={y} r="12" fill={i % 3 === 0 ? "#c2663f" : i % 3 === 1 ? "#d97706" : "#a16207"} />
              <circle cx={x - 3} cy={y - 2} r="1.5" fill="#1f2937" />
              <circle cx={x + 3} cy={y - 2} r="1.5" fill="#1f2937" />
              <path d={`M${x - 3} ${y + 3}c2 2 4 2 6 0`} stroke="#dc2626" strokeWidth="1" fill="none" />
            </g>
          );
        })}
        
        <circle cx="100" cy="100" r="60" stroke="#059669" strokeWidth="2" fill="none" opacity="0.3" strokeDasharray="5,5" />
      </g>
    </svg>
  );
};

// Support network illustration
export const SupportNetwork = ({ className = "" }: { className?: string }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const networkRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (svgRef.current && networkRef.current) {
      const nodes = networkRef.current.querySelectorAll('.network-node');
      
      nodes.forEach((node, index) => {
        gsap.to(node, {
          scale: 1.1,
          duration: 1.5 + (index * 0.2),
          ease: "power2.inOut",
          yoyo: true,
          repeat: -1,
          delay: index * 0.3
        });
      });
    }
  }, []);

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="0 0 200 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g ref={networkRef}>
        <circle className="network-node" cx="50" cy="40" r="12" fill="#059669" />
        <circle className="network-node" cx="150" cy="40" r="12" fill="#fbbf24" />
        <circle className="network-node" cx="100" cy="80" r="15" fill="#dc2626" />
        <circle className="network-node" cx="30" cy="110" r="10" fill="#059669" />
        <circle className="network-node" cx="170" cy="110" r="10" fill="#fbbf24" />
        
        <line x1="50" y1="40" x2="100" y2="80" stroke="#059669" strokeWidth="2" opacity="0.6" />
        <line x1="150" y1="40" x2="100" y2="80" stroke="#fbbf24" strokeWidth="2" opacity="0.6" />
        <line x1="100" y1="80" x2="30" y2="110" stroke="#dc2626" strokeWidth="2" opacity="0.6" />
        <line x1="100" y1="80" x2="170" y2="110" stroke="#dc2626" strokeWidth="2" opacity="0.6" />
        <line x1="50" y1="40" x2="30" y2="110" stroke="#059669" strokeWidth="1.5" opacity="0.4" />
        <line x1="150" y1="40" x2="170" y2="110" stroke="#fbbf24" strokeWidth="1.5" opacity="0.4" />
      </g>
    </svg>
  );
};