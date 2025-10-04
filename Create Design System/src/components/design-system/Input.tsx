import React from 'react';
import { cn } from '../ui/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: 'default' | 'search' | 'outlined';
  size?: 'sm' | 'md' | 'lg';
  error?: boolean;
  icon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ 
    variant = 'default',
    size = 'md',
    error = false,
    icon,
    rightIcon,
    className,
    ...props 
  }, ref) => {
    return (
      <div className="relative">
        {/* Left Icon */}
        {icon && (
          <div className={cn(
            'absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none',
            {
              'w-4 h-4': size === 'sm',
              'w-5 h-5': size === 'md',
              'w-6 h-6': size === 'lg',
            }
          )}>
            {icon}
          </div>
        )}
        
        <input
          ref={ref}
          className={cn(
            // Base styles
            'w-full rounded-xl border-2 transition-all duration-200 placeholder:text-gray-400 focus:outline-none focus:ring-0',
            
            // Size variants
            {
              'px-3 py-2 text-sm': size === 'sm',
              'px-4 py-3 text-base': size === 'md',
              'px-5 py-4 text-lg': size === 'lg',
            },
            
            // Icon padding adjustments
            icon && {
              'pl-9': size === 'sm',
              'pl-11': size === 'md',
              'pl-13': size === 'lg',
            },
            
            rightIcon && {
              'pr-9': size === 'sm',
              'pr-11': size === 'md', 
              'pr-13': size === 'lg',
            },
            
            // Variant styles
            {
              // Default variant
              'bg-white border-[#ebebeb] shadow-[0px_2px_0px_0px_#e5e5e5] focus:border-[#1cb0f6] focus:shadow-[0px_2px_0px_0px_#1cb0f6]': variant === 'default',
              
              // Search variant
              'bg-gray-50 border-gray-200 focus:bg-white focus:border-[#1cb0f6]': variant === 'search',
              
              // Outlined variant
              'bg-transparent border-[#ebebeb] focus:border-[#1cb0f6]': variant === 'outlined',
            },
            
            // Error state
            error && 'border-red-400 focus:border-red-500 shadow-[0px_2px_0px_0px_#ef4444]',
            
            className
          )}
          {...props}
        />
        
        {/* Right Icon */}
        {rightIcon && (
          <div className={cn(
            'absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400',
            {
              'w-4 h-4': size === 'sm',
              'w-5 h-5': size === 'md',
              'w-6 h-6': size === 'lg',
            }
          )}>
            {rightIcon}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';