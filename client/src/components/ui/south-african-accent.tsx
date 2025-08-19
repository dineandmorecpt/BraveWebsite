import { ReactNode } from 'react';

interface SouthAfricanAccentProps {
  children: ReactNode;
  variant?: 'ubuntu' | 'rainbow' | 'madiba' | 'soweto';
  className?: string;
}

const SouthAfricanAccent = ({ 
  children, 
  variant = 'ubuntu', 
  className = '' 
}: SouthAfricanAccentProps) => {
  const getVariantClass = () => {
    switch (variant) {
      case 'ubuntu':
        return 'ubuntu-pattern';
      case 'rainbow':
        return 'rainbow-nation-border';
      case 'madiba':
        return 'madiba-quote';
      case 'soweto':
        return 'soweto-pattern';
      default:
        return '';
    }
  };

  return (
    <div className={`${getVariantClass()} ${className}`}>
      {children}
    </div>
  );
};

export default SouthAfricanAccent;