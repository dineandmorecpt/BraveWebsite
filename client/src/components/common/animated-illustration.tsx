import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface AnimatedIllustrationProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  animation?: 'float' | 'bounce' | 'pulse' | 'gentle-sway';
  className?: string;
}

const AnimatedIllustration = ({ 
  src, 
  alt, 
  size = 'md', 
  animation = 'float',
  className = '' 
}: AnimatedIllustrationProps) => {
  const illustrationRef = useRef<HTMLDivElement>(null);

  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32'
  };

  useEffect(() => {
    const element = illustrationRef.current;
    if (!element) return;

    let animationInstance: GSAPTween;

    switch (animation) {
      case 'float':
        animationInstance = gsap.to(element, {
          y: -8,
          duration: 2,
          ease: "power1.inOut",
          yoyo: true,
          repeat: -1
        });
        break;
      
      case 'bounce':
        animationInstance = gsap.to(element, {
          y: -12,
          duration: 1.5,
          ease: "bounce.out",
          yoyo: true,
          repeat: -1
        });
        break;
      
      case 'pulse':
        animationInstance = gsap.to(element, {
          scale: 1.05,
          duration: 1.8,
          ease: "power2.inOut",
          yoyo: true,
          repeat: -1
        });
        break;
      
      case 'gentle-sway':
        animationInstance = gsap.to(element, {
          rotation: 3,
          duration: 3,
          ease: "power1.inOut",
          yoyo: true,
          repeat: -1
        });
        break;
    }

    return () => {
      if (animationInstance) {
        animationInstance.kill();
      }
    };
  }, [animation]);

  return (
    <div 
      ref={illustrationRef}
      className={`${sizeClasses[size]} ${className} flex-shrink-0`}
    >
      <img 
        src={src}
        alt={alt}
        className="w-full h-full object-cover rounded-lg"
      />
    </div>
  );
};

export default AnimatedIllustration;