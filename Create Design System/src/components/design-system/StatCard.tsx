import React from 'react';
import { cn } from '../ui/utils';
import { Typography } from './Typography';

interface StatCardProps {
  icon?: React.ReactNode;
  value: string | number;
  label: string;
  variant?: 'default' | 'icon';
  className?: string;
}

export function StatCard({
  icon,
  value,
  label,
  variant = 'default',
  className
}: StatCardProps) {
  return (
    <div className={cn(
      'flex flex-col items-center text-center min-h-[60px] relative',
      variant === 'icon' && 'border-r-2 border-neutral-200 pr-6',
      variant === 'default' && 'border-r-2 border-neutral-200 px-5',
      className
    )}>
      {/* Icon or Value */}
      {variant === 'icon' ? (
        <div className="flex items-center gap-2 mb-1">
          {icon && (
            <div className="w-8 h-7 rounded-lg border-2 border-[#e4e4e4] flex items-center justify-center">
              {icon}
            </div>
          )}
          <div className="text-center">
            <div className="text-xs text-[#b0b0b0] border border-[#e4e4e4] rounded px-1.5 py-1">
              +{value}
            </div>
          </div>
        </div>
      ) : (
        <Typography 
          variant="body" 
          weight="black" 
          className="text-[20px] leading-[27px] text-[#4b4b4b] mb-0.5"
        >
          {value}
        </Typography>
      )}
      
      {/* Label */}
      <Typography 
        variant="caption" 
        weight="semibold" 
        className="text-[15px] leading-[20px] text-neutral-500"
      >
        {label}
      </Typography>
    </div>
  );
}