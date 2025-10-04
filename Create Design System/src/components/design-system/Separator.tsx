import React from 'react';
import { cn } from '../ui/utils';

interface SeparatorProps {
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

export function Separator({ 
  orientation = 'horizontal',
  className 
}: SeparatorProps) {
  return (
    <div className={cn(
      'bg-[#e7e5e5]',
      {
        'h-0.5 w-full': orientation === 'horizontal',
        'w-0.5 h-full': orientation === 'vertical',
      },
      className
    )} />
  );
}