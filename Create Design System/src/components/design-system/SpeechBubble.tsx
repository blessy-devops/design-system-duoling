import React from 'react';
import { cn } from '../ui/utils';

interface SpeechBubbleProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'compact';
}

export function SpeechBubble({ 
  children, 
  className,
  variant = 'default'
}: SpeechBubbleProps) {
  return (
    <div className={cn(
      'relative bg-white border-2 border-[#e7e5e5] rounded-xl',
      {
        'p-6': variant === 'default',
        'p-4': variant === 'compact',
      },
      className
    )}>
      {/* Content */}
      <div className="text-center">
        {children}
      </div>
      
      {/* Speech bubble tail */}
      <div className="absolute bottom-0 left-8 translate-y-full">
        <svg 
          width="24" 
          height="12" 
          viewBox="0 0 24 12" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M2 2C8 8 16 8 22 2V12H2V2Z" 
            fill="white" 
            stroke="#e7e5e5" 
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  );
}