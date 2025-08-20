import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedImageProps {
  src: string;
  alt: string;
  className?: string;
  animationType?: 'fadeIn' | 'slideUp' | 'scaleIn' | 'parallax' | 'float';
  delay?: number;
  triggerOnScroll?: boolean;
}

const AnimatedImage = ({ 
  src, 
  alt, 
  className = '', 
  animationType = 'fadeIn',
  delay = 0,
  triggerOnScroll = true
}: AnimatedImageProps) => {
  const imageRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const image = imageRef.current;
    const container = containerRef.current;
    if (!image || !container) return;

    // Set initial state
    gsap.set(image, {
      opacity: animationType === 'fadeIn' || animationType === 'slideUp' || animationType === 'scaleIn' ? 0 : 1,
      y: animationType === 'slideUp' ? 50 : 0,
      scale: animationType === 'scaleIn' ? 0.8 : 1,
    });

    const createAnimation = () => {
      const timeline = gsap.timeline({ delay });
      
      switch (animationType) {
        case 'fadeIn':
          timeline.to(image, {
            opacity: 1,
            duration: 1,
            ease: "power2.out"
          });
          break;
          
        case 'slideUp':
          timeline.to(image, {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out"
          });
          break;
          
        case 'scaleIn':
          timeline.to(image, {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "back.out(1.7)"
          });
          break;
          
        case 'parallax':
          timeline.to(image, {
            opacity: 1,
            duration: 0.8,
            ease: "power2.out"
          });
          
          // Add parallax effect on scroll
          gsap.to(image, {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          });
          break;
          
        case 'float':
          timeline.to(image, {
            opacity: 1,
            duration: 0.8,
            ease: "power2.out"
          });
          
          // Add floating animation
          gsap.to(image, {
            y: -10,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut"
          });
          break;
      }
      
      return timeline;
    };

    if (triggerOnScroll) {
      ScrollTrigger.create({
        trigger: container,
        start: "top 80%",
        onEnter: () => createAnimation(),
        once: true
      });
    } else {
      createAnimation();
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.trigger === container) {
          trigger.kill();
        }
      });
    };
  }, [animationType, delay, triggerOnScroll]);

  return (
    <div ref={containerRef} className="overflow-hidden">
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className={`w-full h-full object-cover ${className}`}
        loading="lazy"
      />
    </div>
  );
};

export default AnimatedImage;