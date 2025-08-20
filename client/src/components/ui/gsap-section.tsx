import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface GSAPSectionProps {
  children: ReactNode;
  className?: string;
  animationType?: 'fadeUp' | 'fadeIn' | 'slideLeft' | 'slideRight' | 'scale';
  delay?: number;
  duration?: number;
  stagger?: number;
}

const GSAPSection = ({ 
  children, 
  className = "",
  animationType = 'fadeUp',
  delay = 0,
  duration = 0.8,
  stagger = 0.1
}: GSAPSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    let fromVars: any = { opacity: 0 };
    let toVars: any = { opacity: 1, duration, ease: "power2.out", delay };

    switch (animationType) {
      case 'fadeUp':
        fromVars.y = 50;
        toVars.y = 0;
        break;
      case 'slideLeft':
        fromVars.x = 100;
        toVars.x = 0;
        break;
      case 'slideRight':
        fromVars.x = -100;
        toVars.x = 0;
        break;
      case 'scale':
        fromVars.scale = 0.8;
        toVars.scale = 1;
        break;
      case 'fadeIn':
      default:
        // Already set above
        break;
    }

    // Check if element has children to stagger
    const children = element.children;
    if (children.length > 1 && stagger > 0) {
      gsap.set(children, fromVars);
      ScrollTrigger.batch(children, {
        onEnter: (elements) => gsap.to(elements, { ...toVars, stagger }),
        start: "top 80%",
        end: "bottom 20%",
      });
    } else {
      gsap.set(element, fromVars);
      ScrollTrigger.create({
        trigger: element,
        start: "top 80%",
        onEnter: () => gsap.to(element, toVars),
        onLeaveBack: () => gsap.set(element, fromVars),
      });
    }

    return () => {
      ScrollTrigger.killAll();
    };
  }, [animationType, delay, duration, stagger]);

  return (
    <div ref={sectionRef} className={className}>
      {children}
    </div>
  );
};

export default GSAPSection;