import React from 'react';
import { cn } from '../ui/utils';

interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'info' | 'bronze' | 'silver' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function Badge({
  variant = 'default',
  size = 'md',
  icon,
  children,
  className
}: BadgeProps) {
  return (
    <div className={cn(
      'inline-flex items-center justify-center rounded-lg font-medium',
      
      // Size variants
      {
        'px-2 py-1 text-xs gap-1': size === 'sm',
        'px-3 py-1.5 text-sm gap-1.5': size === 'md',
        'px-4 py-2 text-base gap-2': size === 'lg',
      },
      
      // Variant styles
      {
        'bg-gray-100 text-gray-800': variant === 'default',
        'bg-green-100 text-green-800': variant === 'success',
        'bg-yellow-100 text-yellow-800': variant === 'warning',
        'bg-blue-100 text-blue-800': variant === 'info',
        'bg-gradient-to-b from-amber-400 to-amber-600 text-white shadow-sm': variant === 'bronze',
        'bg-gradient-to-b from-gray-300 to-gray-500 text-white shadow-sm': variant === 'silver',
        'bg-gradient-to-b from-yellow-400 to-yellow-600 text-white shadow-sm': variant === 'gold',
      },
      
      className
    )}>
      {icon && (
        <span className="flex-shrink-0">
          {icon}
        </span>
      )}
      
      {children && (
        <span className="whitespace-nowrap">
          {children}
        </span>
      )}
    </div>
  );
}