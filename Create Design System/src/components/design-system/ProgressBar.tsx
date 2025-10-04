import React from 'react';
import { cn } from '../ui/utils';

interface ProgressBarProps {
  progress: number; // 0-100
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ProgressBar({ 
  progress, 
  className,
  size = 'md'
}: ProgressBarProps) {
  const clampedProgress = Math.max(0, Math.min(100, progress));
  
  return (
    <div className={cn(
      'relative bg-[#e7e4e7] rounded-full overflow-hidden',
      {
        'h-3': size === 'sm',
        'h-4': size === 'md',
        'h-5': size === 'lg',
      },
      className
    )}>
      {/* Progress fill */}
      <div 
        className="absolute left-0 top-0 h-full bg-[#5ccf04] rounded-full transition-all duration-300 ease-out"
        style={{ width: `${clampedProgress}%` }}
      />
      
      {/* Highlight indicator */}
      {clampedProgress > 0 && (
        <div 
          className="absolute top-0.5 h-1.5 bg-[#7cd835] rounded-full transition-all duration-300 ease-out"
          style={{ 
            left: `${Math.max(0, clampedProgress - 5)}%`,
            width: '4px'
          }}
        />
      )}
    </div>
  );
}