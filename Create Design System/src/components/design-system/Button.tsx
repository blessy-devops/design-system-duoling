import React from 'react';
import { cn } from '../ui/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ 
  variant = 'primary', 
  size = 'md', 
  className, 
  children, 
  ...props 
}: ButtonProps) {
  return (
    <button
      className={cn(
        // Base styles
        'relative flex items-center justify-center gap-2 rounded-xl transition-all duration-200 font-medium overflow-hidden',
        
        // Size variants
        {
          'px-4 py-2.5 text-sm': size === 'sm',
          'px-4 py-3 text-base': size === 'md',
          'px-6 py-4 text-lg': size === 'lg',
        },
        
        // Variant styles
        {
          // Primary button (green like CONTINUE button)
          'bg-[#58cc02] text-white border border-[#58cc02] shadow-[0px_4px_0px_0px_#5aa703] active:translate-y-[2px] active:shadow-[0px_2px_0px_0px_#5aa703]': variant === 'primary',
          
          // Secondary button
          'bg-white text-[#4b4b4b] border-2 border-[#ebebeb] shadow-[0px_2px_0px_0px_#ebebeb] active:translate-y-[1px] active:shadow-[0px_1px_0px_0px_#ebebeb]': variant === 'secondary',
          
          // Outline button
          'bg-transparent text-[#4b4b4b] border-2 border-[#ebebeb] hover:bg-gray-50': variant === 'outline',
        },
        
        className
      )}
      {...props}
    >
      <span className={cn(
        'leading-tight',
        variant === 'primary' && 'text-shadow-[rgba(0,0,0,0.25)_0px_1px_14.5px] uppercase tracking-wide'
      )}>
        {children}
      </span>
    </button>
  );
}