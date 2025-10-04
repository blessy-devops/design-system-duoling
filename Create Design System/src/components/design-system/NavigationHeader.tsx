import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { cn } from '../ui/utils';
import { ProgressBar } from './ProgressBar';

interface NavigationHeaderProps {
  onBack?: () => void;
  progress?: number;
  title?: string;
  className?: string;
}

export function NavigationHeader({
  onBack,
  progress,
  title,
  className
}: NavigationHeaderProps) {
  return (
    <div className={cn(
      'flex items-center gap-4 p-3 bg-white',
      className
    )}>
      {/* Back button */}
      {onBack && (
        <button
          onClick={onBack}
          className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#B0ADB1]" />
        </button>
      )}
      
      {/* Progress bar */}
      {progress !== undefined && (
        <div className="flex-1">
          <ProgressBar progress={progress} />
        </div>
      )}
      
      {/* Title (optional) */}
      {title && (
        <div className="flex-1">
          <h1 className="text-lg font-semibold text-[#4b4b4b]">{title}</h1>
        </div>
      )}
    </div>
  );
}