import React from 'react';
import { cn } from '../ui/utils';

interface SelectionCardProps {
  selected?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
  title: string;
  subtitle?: string;
  className?: string;
}

export function SelectionCard({
  selected = false,
  disabled = false,
  onClick,
  icon,
  title,
  subtitle,
  className
}: SelectionCardProps) {
  return (
    <div
      onClick={!disabled ? onClick : undefined}
      className={cn(
        // Base styles
        'relative flex items-center gap-3.5 p-2 rounded-xl cursor-pointer transition-all duration-200',
        
        // States
        {
          // Default state
          'bg-white border-2 border-[#ebebeb] shadow-[0px_2px_0px_0px_#ebebeb]': !selected && !disabled,
          
          // Selected state (blue like French selection)
          'bg-[#d2effd] border-2 border-[#77d0fa] shadow-[0px_2px_0px_0px_#77d0fa]': selected && !disabled,
          
          // Disabled state
          'bg-gray-100 border-2 border-gray-200 cursor-not-allowed opacity-60': disabled,
        },
        
        className
      )}
    >
      {/* Icon container */}
      {icon && (
        <div className="flex-shrink-0 w-[46px] h-[38px] rounded-lg overflow-hidden">
          {icon}
        </div>
      )}
      
      {/* Content */}
      <div className="flex-1 flex flex-col gap-0.5 justify-center min-h-[38px]">
        <h3 className={cn(
          'font-black text-lg leading-7 whitespace-nowrap',
          {
            'text-[#4b4b4b]': !selected,
            'text-[#1cb0f6]': selected,
            'text-gray-500': disabled,
          }
        )}>
          {title}
        </h3>
        {subtitle && (
          <p className={cn(
            'text-sm leading-5',
            {
              'text-[#6b6b6b]': !selected,
              'text-[#0ea5e9]': selected,
              'text-gray-400': disabled,
            }
          )}>
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}