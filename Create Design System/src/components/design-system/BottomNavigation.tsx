import React from 'react';
import { cn } from '../ui/utils';

interface NavItem {
  id: string;
  icon: React.ReactNode;
  label?: string;
  active?: boolean;
  badge?: boolean;
}

interface BottomNavigationProps {
  items: NavItem[];
  onItemClick?: (id: string) => void;
  className?: string;
}

export function BottomNavigation({
  items,
  onItemClick,
  className
}: BottomNavigationProps) {
  return (
    <div className={cn(
      'bg-white border-t-2 border-[#e6e3e6] px-3 py-2.5',
      className
    )}>
      <div className="flex items-center justify-between max-w-sm mx-auto">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onItemClick?.(item.id)}
            className={cn(
              'relative flex flex-col items-center justify-center p-1 rounded-lg transition-colors',
              item.active && 'bg-[#e1f4ff] border-2 border-[#91d7f6]',
              !item.active && 'hover:bg-gray-50'
            )}
          >
            {/* Icon */}
            <div className={cn(
              'flex items-center justify-center w-8 h-8',
              item.active && 'p-1'
            )}>
              {item.icon}
            </div>
            
            {/* Badge */}
            {item.badge && (
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
            )}
            
            {/* Label */}
            {item.label && (
              <span className="text-xs text-gray-600 mt-0.5">
                {item.label}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}