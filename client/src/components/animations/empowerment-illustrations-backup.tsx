import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Confident young woman - matching reference style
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
      {/* Background glow */}
      <circle cx="100" cy="100" r="90" fill="url(#glowGradient)" opacity="0.4" />
      
      <g ref={floatingRef}>
        {/* Head */}
        <circle cx="100" cy="80" r="28" fill="#c2663f" />
        
        {/* Hair - curly afro style */}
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
        
        {/* Body - yellow top like reference */}
        <ellipse cx="100" cy="135" rx="32" ry="40" fill="#fbbf24" />
        
        {/* Arms - both raised in victory/confidence pose */}
        <ellipse cx="75" cy="115" rx="8" ry="15" fill="#c2663f" transform="rotate(-25 75 115)" />
        <ellipse cx="125" cy="115" rx="8" ry="15" fill="#c2663f" transform="rotate(25 125 115)" />
        <circle cx="70" cy="105" r="6" fill="#c2663f" />
        <circle cx="130" cy="105" r="6" fill="#c2663f" />
        
        {/* Hands making thumbs up gesture */}
        <ellipse cx="68" cy="100" rx="3" ry="6" fill="#c2663f" transform="rotate(10 68 100)" />
        <ellipse cx="132" cy="100" rx="3" ry="6" fill="#c2663f" transform="rotate(-10 132 100)" />
      </g>
      
      {/* Floating sparkles */}
      <g ref={sparkleRef}>
        <path d="M40 50l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" fill="#059669" opacity="0.8" />
        <path d="M160 60l1.5 4.5h4.5l-3.5 3 1.5 4.5-3.5-3-3.5 3 1.5-4.5-3.5-3h4.5z" fill="#fbbf24" opacity="0.7" />
        <path d="M50 140l1 3h3l-2.5 2 1 3-2.5-2-2.5 2 1-3-2.5-2h3z" fill="#ef4444" opacity="0.6" />
        <path d="M150 135l1 3h3l-2.5 2 1 3-2.5-2-2.5 2 1-3-2.5-2h3z" fill="#059669" opacity="0.7" />
      </g>
      
      {/* Gradient definitions */}
      <defs>
        <radialGradient id="glowGradient" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#059669" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
    </svg>
  );
};

// Learning focused girl for programmes section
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
        {/* Circle of girls holding hands */}
        <circle cx="100" cy="60" r="8" fill="#c2663f" />
        <circle cx="140" cy="100" r="8" fill="#d97706" />
        <circle cx="100" cy="140" r="8" fill="#c2663f" />
        <circle cx="60" cy="100" r="8" fill="#d97706" />
        
        {/* Connecting hands/arms */}
        <line x1="108" y1="60" x2="132" y2="100" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
        <line x1="140" y1="108" x2="100" y2="132" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
        <line x1="92" y1="140" x2="68" y2="100" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
        <line x1="60" y1="92" x2="100" y2="68" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
      </g>
      
      {/* Central heart */}
      <path d="M100 100c-3-6 0-12 6-12s9 6 6 12l-6 6-6-6z" fill="#ef4444" />
    </svg>
  );
};

// Girls supporting each other
export const SupportNetwork = ({ className = "" }: { className?: string }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const girl1Ref = useRef<SVGGElement>(null);
  const girl2Ref = useRef<SVGGElement>(null);
  const girl3Ref = useRef<SVGGElement>(null);

  useEffect(() => {
    if (svgRef.current && girl1Ref.current && girl2Ref.current && girl3Ref.current) {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      
      // Animate girls in sequence - wave effect
      tl.to(girl1Ref.current, { y: -8, duration: 0.6, ease: "power2.inOut" })
        .to(girl2Ref.current, { y: -8, duration: 0.6, ease: "power2.inOut" }, "-=0.3")
        .to(girl3Ref.current, { y: -8, duration: 0.6, ease: "power2.inOut" }, "-=0.3")
        .to([girl1Ref.current, girl2Ref.current, girl3Ref.current], { 
          y: 0, 
          duration: 0.8, 
          ease: "bounce.out" 
        });
    }
  }, []);

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="0 0 240 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background */}
      <ellipse cx="120" cy="170" rx="110" ry="25" fill="#059669" opacity="0.1" />
      
      {/* Girl 1 */}
      <g ref={girl1Ref}>
        <circle cx="60" cy="90" r="25" fill="#c2663f" />
        <path d="M35 75c0-20 10-25 25-25s25 5 25 25c0-5 5-10 10-5-5 15-5 25-10 35-15 0-30 0-40-10-5-10-10-20-10-20z" fill="#7c2d12" />
        <ellipse cx="60" cy="130" rx="20" ry="30" fill="#dc2626" />
        <circle cx="55" cy="85" r="3" fill="#1f2937" />
        <circle cx="65" cy="85" r="3" fill="#1f2937" />
        <path d="M55 95c2 4 8 4 10 0" stroke="#dc2626" strokeWidth="1.5" fill="none" />
      </g>
      
      {/* Girl 2 */}
      <g ref={girl2Ref}>
        <circle cx="120" cy="85" r="28" fill="#d97706" />
        <path d="M90 65c0-25 12-30 30-30s30 5 30 30c0-8 8-12 12-8-8 20-8 30-12 40-18 0-35 0-45-12-8-12-15-20-15-20z" fill="#1f2937" />
        <ellipse cx="120" cy="130" rx="22" ry="32" fill="#fbbf24" />
        <circle cx="113" cy="80" r="3" fill="#1f2937" />
        <circle cx="127" cy="80" r="3" fill="#1f2937" />
        <path d="M113 92c3 5 11 5 14 0" stroke="#dc2626" strokeWidth="1.5" fill="none" />
      </g>
      
      {/* Girl 3 */}
      <g ref={girl3Ref}>
        <circle cx="180" cy="90" r="25" fill="#a16207" />
        <path d="M155 75c0-20 10-25 25-25s25 5 25 25c0-5 5-10 10-5-5 15-5 25-10 35-15 0-30 0-40-10-5-10-10-20-10-20z" fill="#059669" />
        <ellipse cx="180" cy="130" rx="20" ry="30" fill="#059669" />
        <circle cx="175" cy="85" r="3" fill="#1f2937" />
        <circle cx="185" cy="85" r="3" fill="#1f2937" />
        <path d="M175 95c2 4 8 4 10 0" stroke="#dc2626" strokeWidth="1.5" fill="none" />
      </g>
      
      {/* Connecting hearts */}
      <path d="M85 110c-1-2 0-4 2-4s3 2 2 4l-2 2-2-2z" fill="#ef4444" opacity="0.7" />
      <path d="M155 110c-1-2 0-4 2-4s3 2 2 4l-2 2-2-2z" fill="#ef4444" opacity="0.7" />
    </svg>
  );
};


      viewBox="0 0 200 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background */}
      <circle cx="100" cy="110" r="90" fill="#fef3c7" opacity="0.3" />
      
      {/* Girl */}
      <circle cx="100" cy="100" r="30" fill="#c2663f" />
      <path d="M70 80c0-20 12-30 30-30s30 10 30 30c8-10 12-15 18-10-8 18-12 30-18 40-12 5-25 5-35 0s-25 0-35-5c-5-10-10-25 10-25z" fill="#1f2937" />
      <ellipse cx="100" cy="150" rx="25" ry="35" fill="#059669" />
      
      {/* Eyes */}
      <circle cx="90" cy="95" r="3" fill="#1f2937" />
      <circle cx="110" cy="95" r="3" fill="#1f2937" />
      <circle cx="91" cy="93" r="1" fill="white" />
      <circle cx="111" cy="93" r="1" fill="white" />
      
      {/* Happy smile */}
      <path d="M88 108c6 8 18 8 24 0" stroke="#dc2626" strokeWidth="2" fill="none" strokeLinecap="round" />
      
      {/* Book */}
      <g ref={bookRef}>
        <rect x="75" y="125" width="50" height="35" rx="3" fill="#fbbf24" />
        <rect x="78" y="128" width="44" height="29" rx="2" fill="white" />
        <line x1="82" y1="135" x2="115" y2="135" stroke="#059669" strokeWidth="2" />
        <line x1="82" y1="142" x2="110" y2="142" stroke="#059669" strokeWidth="1.5" />
        <line x1="82" y1="148" x2="118" y2="148" stroke="#059669" strokeWidth="1.5" />
      </g>
      
      {/* Knowledge stars */}
      <g ref={starsRef}>
        <path d="M50 60l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" fill="#fbbf24" />
        <path d="M150 50l2 6h6l-5 4 2 6-5-4-5 4 2-6-5-4h6z" fill="#ef4444" />
        <path d="M160 90l1.5 4.5h4.5l-3.5 3 1.5 4.5-3.5-3-3.5 3 1.5-4.5-3.5-3h4.5z" fill="#059669" />
        <path d="M40 100l1.5 4.5h4.5l-3.5 3 1.5 4.5-3.5-3-3.5 3 1.5-4.5-3.5-3h4.5z" fill="#dc2626" />
      </g>
      
      <text x="100" y="200" textAnchor="middle" fill="#059669" fontSize="10" fontWeight="bold">
        LEARN & GROW
      </text>
    </svg>
  );
};

// Community building illustration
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
        {/* Center circle */}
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
        
        {/* Connecting lines */}
        <circle cx="100" cy="100" r="60" stroke="#059669" strokeWidth="2" fill="none" opacity="0.3" strokeDasharray="5,5" />
      </g>
    </svg>
  );
};