import { useRef, useEffect, ReactNode } from "react";
import { gsap } from "gsap";

interface GSAPButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  animationType?: 'bounce' | 'scale' | 'rotate' | 'pulse';
}

const GSAPButton = ({ 
  children, 
  className = "", 
  onClick, 
  href,
  animationType = 'scale'
}: GSAPButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  useEffect(() => {
    const element = buttonRef.current;
    if (!element) return;

    const handleMouseEnter = () => {
      switch (animationType) {
        case 'bounce':
          gsap.to(element, {
            y: -5,
            duration: 0.3,
            ease: "back.out(1.7)",
          });
          break;
        case 'scale':
          gsap.to(element, {
            scale: 1.05,
            duration: 0.3,
            ease: "power2.out",
          });
          break;
        case 'rotate':
          gsap.to(element, {
            rotation: 5,
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out",
          });
          break;
        case 'pulse':
          gsap.to(element, {
            scale: 1.1,
            duration: 0.15,
            ease: "power2.out",
            yoyo: true,
            repeat: 1,
          });
          break;
      }
    };

    const handleMouseLeave = () => {
      gsap.to(element, {
        y: 0,
        scale: 1,
        rotation: 0,
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleClick = () => {
      gsap.to(element, {
        scale: 0.95,
        duration: 0.1,
        ease: "power2.out",
        yoyo: true,
        repeat: 1,
      });
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('click', handleClick);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('click', handleClick);
    };
  }, [animationType]);

  if (href) {
    return (
      <a
        ref={buttonRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={className}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={buttonRef as React.RefObject<HTMLButtonElement>}
      className={className}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default GSAPButton;