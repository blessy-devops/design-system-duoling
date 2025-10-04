import React from 'react';
import { cn } from '../ui/utils';

interface IconCardProps {
  icon: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'badge' | 'achievement';
  className?: string;
}

export function IconCard({
  icon,
  selected = false,
  onClick,
  size = 'md',
  variant = 'default',
  className
}: IconCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex items-center justify-center rounded-lg transition-all duration-200 border-2',
        
        // Size variants
        {
          'w-8 h-8 p-1': size === 'sm',
          'w-10 h-10 p-2': size === 'md',
          'w-12 h-12 p-2.5': size === 'lg',
        },
        
        // Base styles based on variant
        {
          // Default variant
          'bg-white border-[#ebebeb] hover:border-[#1cb0f6] hover:bg-blue-50': variant === 'default',
          
          // Badge variant (with special background)
          'bg-[#e1f4ff] border-[#91d7f6]': variant === 'badge' && selected,
          'bg-white border-[#ebebeb] hover:bg-gray-50': variant === 'badge' && !selected,
          
          // Achievement variant  
          'bg-gradient-to-b from-yellow-400 to-yellow-600 border-yellow-500 shadow-sm': variant === 'achievement',
        },
        
        // Selected state for default variant
        selected && variant === 'default' && 'border-[#1cb0f6] bg-blue-50',
        
        className
      )}
    >
      <div className={cn(
        'flex items-center justify-center',
        {
          'w-4 h-4': size === 'sm',
          'w-6 h-6': size === 'md',
          'w-8 h-8': size === 'lg',
        }
      )}>
        {icon}
      </div>
    </button>
  );
}