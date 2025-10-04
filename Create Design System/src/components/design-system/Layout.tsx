import React from 'react';
import { cn } from '../ui/utils';

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

interface ContainerProps extends LayoutProps {
  size?: 'sm' | 'md' | 'lg' | 'full';
}

interface StackProps extends LayoutProps {
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  direction?: 'vertical' | 'horizontal';
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around';
}

// Container component for consistent width and padding
export function Container({ 
  children, 
  size = 'md',
  className 
}: ContainerProps) {
  return (
    <div className={cn(
      'w-full mx-auto px-4',
      {
        'max-w-sm': size === 'sm',   // ~384px
        'max-w-md': size === 'md',   // ~448px (mobile-first)
        'max-w-2xl': size === 'lg',  // ~672px
        'max-w-none': size === 'full',
      },
      className
    )}>
      {children}
    </div>
  );
}

// Stack component for consistent spacing between elements
export function Stack({ 
  children, 
  spacing = 'md',
  direction = 'vertical',
  align = 'stretch',
  justify = 'start',
  className 
}: StackProps) {
  return (
    <div className={cn(
      'flex',
      {
        'flex-col': direction === 'vertical',
        'flex-row': direction === 'horizontal',
      },
      {
        // Spacing
        'gap-1': spacing === 'xs',
        'gap-2': spacing === 'sm', 
        'gap-4': spacing === 'md',
        'gap-6': spacing === 'lg',
        'gap-8': spacing === 'xl',
      },
      {
        // Align
        'items-start': align === 'start',
        'items-center': align === 'center',
        'items-end': align === 'end',
        'items-stretch': align === 'stretch',
      },
      {
        // Justify
        'justify-start': justify === 'start',
        'justify-center': justify === 'center',
        'justify-end': justify === 'end',
        'justify-between': justify === 'between',
        'justify-around': justify === 'around',
      },
      className
    )}>
      {children}
    </div>
  );
}

// Page wrapper with mobile-first design
export function Page({ children, className }: LayoutProps) {
  return (
    <div className={cn(
      'min-h-screen bg-white flex flex-col',
      className
    )}>
      {children}
    </div>
  );
}

// Content area that grows to fill space
export function Content({ children, className }: LayoutProps) {
  return (
    <div className={cn(
      'flex-1 flex flex-col',
      className
    )}>
      {children}
    </div>
  );
}

// Fixed bottom section for buttons/actions
export function BottomSection({ children, className }: LayoutProps) {
  return (
    <div className={cn(
      'bg-white border-t border-[#ebebeb] p-4 pb-6',
      className
    )}>
      {children}
    </div>
  );
}