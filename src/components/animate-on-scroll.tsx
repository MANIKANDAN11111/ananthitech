'use client';

import { useRef, useEffect, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface AnimateOnScrollProps {
  children: ReactNode;
  className?: string;
  animationClass: string;
  delay?: string;
  threshold?: number;
}

export const AnimateOnScroll = ({
  children,
  className,
  animationClass,
  delay = '0s',
  threshold = 0.1,
}: AnimateOnScrollProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold]);

  return (
    <div
      ref={ref}
      className={cn('opacity-0', isVisible && animationClass, className)}
      style={{
        animationDelay: isVisible ? delay : undefined,
        animationPlayState: isVisible ? 'running' : 'paused',
      }}
    >
      {children}
    </div>
  );
};
