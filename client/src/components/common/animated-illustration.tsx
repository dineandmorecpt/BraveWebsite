import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface AnimatedIllustrationProps {
  src: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  animation?: 'float' | 'bounce' | 'pulse' | 'gentle-sway' | 'dynamic-dance' | 'celebration' | 'excited-bounce' | 'voice-empowerment';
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

    let animationInstance: GSAPTween | gsap.core.Timeline;

    switch (animation) {
      case 'float':
        animationInstance = gsap.to(element, {
          y: -12,
          rotation: 2,
          scale: 1.02,
          duration: 2.5,
          ease: "power2.inOut",
          yoyo: true,
          repeat: -1
        });
        break;
      
      case 'bounce':
        animationInstance = gsap.to(element, {
          y: -20,
          scale: 1.1,
          rotation: 5,
          duration: 1.2,
          ease: "back.out(1.7)",
          yoyo: true,
          repeat: -1
        });
        break;
      
      case 'pulse':
        animationInstance = gsap.to(element, {
          scale: 1.15,
          rotation: 3,
          duration: 1.5,
          ease: "elastic.out(1, 0.5)",
          yoyo: true,
          repeat: -1
        });
        break;
      
      case 'gentle-sway':
        animationInstance = gsap.to(element, {
          rotation: 8,
          y: -6,
          scale: 1.03,
          duration: 3,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1
        });
        break;

      case 'dynamic-dance':
        // Create a complex timeline animation like the energetic character
        const timeline = gsap.timeline({ repeat: -1 });
        timeline
          .to(element, {
            y: -15,
            rotation: -8,
            scale: 1.1,
            duration: 0.6,
            ease: "back.out(1.7)"
          })
          .to(element, {
            y: -25,
            rotation: 8,
            scale: 1.15,
            duration: 0.8,
            ease: "elastic.out(1, 0.6)"
          })
          .to(element, {
            y: -10,
            rotation: -5,
            scale: 1.05,
            duration: 0.7,
            ease: "bounce.out"
          })
          .to(element, {
            y: 0,
            rotation: 0,
            scale: 1,
            duration: 1,
            ease: "elastic.out(1, 0.3)"
          });
        animationInstance = timeline;
        break;

      case 'celebration':
        // Energetic celebration animation
        const celebrationTimeline = gsap.timeline({ repeat: -1 });
        celebrationTimeline
          .to(element, {
            scale: 1.2,
            rotation: 15,
            y: -20,
            duration: 0.5,
            ease: "back.out(2)"
          })
          .to(element, {
            scale: 0.9,
            rotation: -10,
            y: -5,
            duration: 0.4,
            ease: "power2.out"
          })
          .to(element, {
            scale: 1.1,
            rotation: 5,
            y: -15,
            duration: 0.6,
            ease: "elastic.out(1, 0.8)"
          })
          .to(element, {
            scale: 1,
            rotation: 0,
            y: 0,
            duration: 0.8,
            ease: "bounce.out"
          });
        animationInstance = celebrationTimeline;
        break;

      case 'excited-bounce':
        // Quick, excited bouncing like thumbs up character
        animationInstance = gsap.to(element, {
          y: -30,
          scale: 1.25,
          rotation: 10,
          duration: 0.8,
          ease: "elastic.out(1.2, 0.5)",
          yoyo: true,
          repeat: -1,
          repeatDelay: 0.2
        });
        break;

      case 'voice-empowerment':
        // Empowering voice animation - confident and strong
        const voiceTimeline = gsap.timeline({ repeat: -1 });
        voiceTimeline
          .to(element, {
            scale: 1.15,
            rotation: 3,
            y: -10,
            duration: 0.8,
            ease: "power2.out"
          })
          .to(element, {
            scale: 1.25,
            rotation: -2,
            y: -18,
            duration: 0.6,
            ease: "back.out(1.5)"
          })
          .to(element, {
            scale: 1.1,
            rotation: 1,
            y: -8,
            duration: 0.7,
            ease: "elastic.out(1, 0.4)"
          })
          .to(element, {
            scale: 1,
            rotation: 0,
            y: 0,
            duration: 1.2,
            ease: "power2.inOut"
          });
        animationInstance = voiceTimeline;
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
        className="w-full h-full object-cover rounded-lg animated-illustration-style"
      />
    </div>
  );
};

export default AnimatedIllustration;