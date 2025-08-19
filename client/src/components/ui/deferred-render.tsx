import { useState, useEffect, ReactNode } from 'react';

interface DeferredRenderProps {
  children: ReactNode;
  delay?: number; // Delay in milliseconds before rendering
  fallback?: ReactNode;
}

const DeferredRender = ({ children, delay = 100, fallback = null }: DeferredRenderProps) => {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    // Use requestIdleCallback if available, otherwise use setTimeout
    const scheduleRender = () => {
      if ('requestIdleCallback' in window) {
        requestIdleCallback(() => setShouldRender(true), { timeout: delay });
      } else {
        setTimeout(() => setShouldRender(true), delay);
      }
    };

    scheduleRender();
  }, [delay]);

  if (!shouldRender) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

export default DeferredRender;