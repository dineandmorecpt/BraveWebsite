import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

// Girl with raised fist - empowerment symbol
export const EmpoweredGirl = ({ className = "" }: { className?: string }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const fistRef = useRef<SVGGElement>(null);
  const heartRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (svgRef.current && fistRef.current && heartRef.current) {
      const tl = gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 2 });
      
      // Animate the raised fist
      tl.to(fistRef.current, {
        y: -5,
        duration: 0.8,
        ease: "power2.inOut"
      })
      // Animate heart sparkles
      .to(heartRef.current, {
        scale: 1.1,
        opacity: 0.8,
        duration: 0.5,
        ease: "power2.inOut"
      }, "-=0.3");
    }
  }, []);

  return (
    <svg
      ref={svgRef}
      className={className}
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background circle */}
      <circle cx="100" cy="120" r="95" fill="#f0f9ff" opacity="0.3" />
      
      {/* Girl's body */}
      <ellipse cx="100" cy="180" rx="35" ry="45" fill="#fbbf24" />
      
      {/* Girl's head */}
      <circle cx="100" cy="110" r="35" fill="#c2663f" />
      
      {/* Hair */}
      <path
        d="M65 90c0-25 15-35 35-35s35 10 35 35c5-15 10-20 15-15-5 20-10 35-15 45-10 5-25 5-35 0s-25 0-35 0c-5-10-10-25 0-30z"
        fill="#1f2937"
      />
      
      {/* Eyes */}
      <circle cx="88" cy="105" r="4" fill="#1f2937" />
      <circle cx="112" cy="105" r="4" fill="#1f2937" />
      <circle cx="89" cy="103" r="1.5" fill="white" />
      <circle cx="113" cy="103" r="1.5" fill="white" />
      
      {/* Smile */}
      <path d="M90 120c5 8 15 8 20 0" stroke="#dc2626" strokeWidth="2" fill="none" strokeLinecap="round" />
      
      {/* Raised fist */}
      <g ref={fistRef}>
        <circle cx="70" cy="140" r="8" fill="#c2663f" />
        <rect x="62" y="135" width="16" height="20" rx="8" fill="#c2663f" />
      </g>
      
      {/* Other arm */}
      <circle cx="130" cy="155" r="6" fill="#c2663f" />
      <rect x="124" y="150" width="12" height="15" rx="6" fill="#c2663f" />
      
      {/* Heart sparkles around */}
      <g ref={heartRef}>
        <path d="M40 80c-2-4 0-8 4-8s6 4 4 8l-4 4-4-4z" fill="#ef4444" opacity="0.6" />
        <path d="M160 70c-2-4 0-8 4-8s6 4 4 8l-4 4-4-4z" fill="#ef4444" opacity="0.6" />
        <path d="M170 120c-1.5-3 0-6 3-6s4.5 3 3 6l-3 3-3-3z" fill="#f59e0b" opacity="0.6" />
        <path d="M30 130c-1.5-3 0-6 3-6s4.5 3 3 6l-3 3-3-3z" fill="#f59e0b" opacity="0.6" />
      </g>
      
      {/* Inspirational text */}
      <text x="100" y="220" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="bold">
        BRAVE
      </text>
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

// Girl with book/learning
export const LearningGirl = ({ className = "" }: { className?: string }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const bookRef = useRef<SVGGElement>(null);
  const starsRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (svgRef.current && bookRef.current && starsRef.current) {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 2 });
      
      // Animate book floating
      tl.to(bookRef.current, {
        y: -5,
        rotation: 2,
        duration: 1,
        ease: "power2.inOut"
      })
      // Animate knowledge stars
      .to(starsRef.current, {
        rotation: 15,
        scale: 1.1,
        duration: 0.8,
        ease: "power2.inOut"
      }, "-=0.5");
    }
  }, []);

  return (
    <svg
      ref={svgRef}
      className={className}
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