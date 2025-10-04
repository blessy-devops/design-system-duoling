import React from 'react';
import { cn } from '../ui/utils';
import { Typography } from './Typography';
import { ActionButton } from './ActionButton';

interface CompletionCardProps {
  title: string;
  subtitle: string;
  buttonText: string;
  onButtonClick?: () => void;
  mascot?: React.ReactNode;
  className?: string;
}

export function CompletionCard({
  title,
  subtitle,
  buttonText,
  onButtonClick,
  mascot,
  className
}: CompletionCardProps) {
  return (
    <div className={cn(
      'relative bg-[#ddf4ff] rounded-[14px] p-4 pb-6 overflow-hidden w-full max-w-[358px]',
      className
    )}>
      {/* Content */}
      <div className="relative z-10 space-y-3">
        <div className="space-y-1">
          <Typography 
            variant="heading" 
            weight="black" 
            className="text-[20px] leading-[24px] text-[#474b4f]"
          >
            {title}
          </Typography>
          
          <Typography 
            variant="caption" 
            weight="black" 
            className="text-[14px] leading-[20px] text-[#74787b] uppercase tracking-wide"
          >
            {subtitle}
          </Typography>
        </div>
        
        <ActionButton
          variant="primary"
          size="md"
          fullWidth
          onClick={onButtonClick}
          className="mt-3"
        >
          {buttonText}
        </ActionButton>
      </div>
      
      {/* Mascot positioned absolutely */}
      {mascot && (
        <div className="absolute right-4 bottom-2 w-32 h-20 overflow-hidden">
          <div className="relative w-full h-full">
            {mascot}
          </div>
        </div>
      )}
    </div>
  );
}