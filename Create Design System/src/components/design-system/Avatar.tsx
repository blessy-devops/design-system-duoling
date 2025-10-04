import React from 'react';
import { cn } from '../ui/utils';

interface AvatarProps {
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  placeholder?: React.ReactNode;
  className?: string;
}

export function Avatar({ 
  src, 
  alt = 'Avatar', 
  size = 'md',
  placeholder,
  className 
}: AvatarProps) {
  const [imageError, setImageError] = React.useState(false);
  
  return (
    <div className={cn(
      'relative flex-shrink-0 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center',
      {
        'w-6 h-6': size === 'xs',
        'w-8 h-8': size === 'sm', 
        'w-12 h-12': size === 'md',
        'w-16 h-16': size === 'lg',
        'w-24 h-24': size === 'xl',
      },
      className
    )}>
      {src && !imageError ? (
        <img 
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          onError={() => setImageError(true)}
        />
      ) : placeholder ? (
        placeholder
      ) : (
        <div className={cn(
          'bg-gradient-to-br from-blue-400 to-blue-600 w-full h-full flex items-center justify-center text-white',
          {
            'text-xs': size === 'xs',
            'text-sm': size === 'sm',
            'text-base': size === 'md', 
            'text-lg': size === 'lg',
            'text-xl': size === 'xl',
          }
        )}>
          {alt.charAt(0).toUpperCase()}
        </div>
      )}
    </div>
  );
}