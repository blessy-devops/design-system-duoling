import React from 'react';
import { cn } from '../ui/utils';

interface ActionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  children?: React.ReactNode;
  fullWidth?: boolean;
}

export function ActionButton({ 
  variant = 'secondary', 
  size = 'md',
  icon,
  children,
  fullWidth = false,
  className, 
  ...props 
}: ActionButtonProps) {
  return (
    <button
      className={cn(
        // Base styles
        'relative flex items-center justify-center gap-1.5 rounded-xl transition-all duration-200 overflow-hidden',
        
        // Size variants
        {
          'px-3 py-2 text-sm': size === 'sm',
          'px-4 py-2.5 text-base': size === 'md',
          'px-6 py-3 text-lg': size === 'lg',
        },
        
        // Icon only button
        variant === 'icon' && {
          'w-10 h-10 p-0': size === 'sm',
          'w-11 h-11 p-0': size === 'md', 
          'w-12 h-12 p-0': size === 'lg',
        },
        
        // Variant styles
        {
          // Primary button (blue like COMPLETE PROFILE)
          'bg-[#1cb0f7] text-white border border-[#1cb0f7] shadow-[0px_4px_0px_0px_#1898d8] active:translate-y-[2px] active:shadow-[0px_2px_0px_0px_#1898d8]': variant === 'primary',
          
          // Secondary button (white with border)
          'bg-white text-[#1cb0f6] border-2 border-[#ebebeb] shadow-[0px_2px_0px_0px_#e5e5e5] active:translate-y-[1px] active:shadow-[0px_1px_0px_0px_#e5e5e5]': variant === 'secondary',
          
          // Icon button
          'bg-white text-[#1cb0f6] border-2 border-[#ebebeb] shadow-[0px_2px_0px_0px_#e5e5e5] active:translate-y-[1px] active:shadow-[0px_1px_0px_0px_#e5e5e5]': variant === 'icon',
        },
        
        // Full width
        fullWidth && 'w-full',
        
        className
      )}
      {...props}
    >
      {icon && variant !== 'icon' && (
        <span className="flex-shrink-0">
          {icon}
        </span>
      )}
      
      {variant === 'icon' ? (
        icon
      ) : (
        <span className={cn(
          'leading-tight',
          variant === 'primary' && 'text-shadow-[rgba(0,0,0,0.25)_0px_1px_14.5px] uppercase tracking-wide font-bold'
        )}>
          {children}
        </span>
      )}
    </button>
  );
}