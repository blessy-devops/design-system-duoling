import React from 'react';
import { cn } from '../ui/utils';

interface TypographyProps {
  variant?: 'title' | 'heading' | 'body' | 'caption' | 'button';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold' | 'black';
  color?: 'primary' | 'secondary' | 'muted' | 'accent';
  className?: string;
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
}

export function Typography({
  variant = 'body',
  weight = 'normal',
  color = 'primary',
  className,
  children,
  as: Component = 'p'
}: TypographyProps) {
  return (
    <Component
      className={cn(
        // Base styles
        'leading-tight',
        
        // Variant styles
        {
          'text-xl': variant === 'title',
          'text-lg': variant === 'heading', 
          'text-base': variant === 'body',
          'text-sm': variant === 'caption',
          'text-base uppercase tracking-wide': variant === 'button',
        },
        
        // Weight styles
        {
          'font-normal': weight === 'normal',
          'font-medium': weight === 'medium',
          'font-semibold': weight === 'semibold',
          'font-bold': weight === 'bold',
          'font-black': weight === 'black',
        },
        
        // Color styles
        {
          'text-[#4b4b4b]': color === 'primary',
          'text-[#6b6b6b]': color === 'secondary',
          'text-[#8b8b8b]': color === 'muted',
          'text-[#1cb0f6]': color === 'accent',
        },
        
        className
      )}
    >
      {children}
    </Component>
  );
}