import React from 'react';
import { cn } from '../ui/utils';
import { Typography } from './Typography';

interface MetricCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  variant?: 'default' | 'compact';
  className?: string;
}

export function MetricCard({
  icon,
  value,
  label,
  variant = 'default',
  className
}: MetricCardProps) {
  return (
    <div className={cn(
      'bg-white rounded-2xl border-2 border-[#ebebeb] flex items-start gap-2 w-[174px]',
      {
        'p-4': variant === 'compact',
        'px-4 py-3.5': variant === 'default',
      },
      className
    )}>
      {/* Icon */}
      <div className="flex-shrink-0 flex items-center justify-center mt-0.5">
        {icon}
      </div>
      
      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex flex-col gap-1">
          <Typography 
            variant="body" 
            weight="black" 
            className="text-[16px] leading-[15px] text-[#3c3c3c]"
          >
            {value}
          </Typography>
          
          <Typography 
            variant="caption" 
            weight="semibold" 
            className="text-[14px] leading-[19px] text-[#afafaf]"
          >
            {label}
          </Typography>
        </div>
      </div>
    </div>
  );
}