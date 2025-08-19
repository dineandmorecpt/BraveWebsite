import { useEffect, useState } from 'react';

interface UbuntuCircleAnimationProps {
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const UbuntuCircleAnimation = ({ 
  size = 'medium', 
  className = '' 
}: UbuntuCircleAnimationProps) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'w-16 h-16';
      case 'medium':
        return 'w-24 h-24';
      case 'large':
        return 'w-32 h-32';
      default:
        return 'w-24 h-24';
    }
  };

  if (!mounted) return null;

  return (
    <div className={`relative ${getSizeClasses()} ${className}`}>
      {/* Outer ring - represents Ubuntu community */}
      <div className="absolute inset-0 rounded-full border-4 border-sa-gold opacity-30 african-float" 
           style={{ animationDelay: '0s' }}></div>
      
      {/* Middle ring - represents connection */}
      <div className="absolute inset-2 rounded-full border-3 border-sa-green opacity-50 african-float" 
           style={{ animationDelay: '1s' }}></div>
      
      {/* Inner circle - represents individual empowerment */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-br from-ubuntu-purple to-sa-blue opacity-70 african-float" 
           style={{ animationDelay: '2s' }}></div>
      
      {/* Center dot - represents BRAVE girl */}
      <div className="absolute inset-6 rounded-full bg-sa-gold mzansi-wave"></div>
    </div>
  );
};

export default UbuntuCircleAnimation;