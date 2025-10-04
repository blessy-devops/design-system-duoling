import React from 'react';
import { Settings } from 'lucide-react';
import { cn } from '../ui/utils';
import { Avatar } from './Avatar';
import { Typography } from './Typography';

interface ProfileCardProps {
  coverImage?: string;
  avatar?: string;
  name: string;
  username?: string;
  joinDate?: string;
  onSettingsClick?: () => void;
  className?: string;
}

export function ProfileCard({
  coverImage,
  avatar,
  name,
  username,
  joinDate,
  onSettingsClick,
  className
}: ProfileCardProps) {
  return (
    <div className={cn('relative bg-white rounded-none overflow-hidden w-full', className)}>
      {/* Cover Image */}
      <div className="relative h-[241px] w-full">
        {coverImage ? (
          <img 
            src={coverImage} 
            alt="Cover" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-200 via-blue-300 to-blue-400" />
        )}
        
        {/* Settings Button */}
        {onSettingsClick && (
          <div className="absolute top-[54px] right-[18px]">
            <button
              onClick={onSettingsClick}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/10 transition-colors"
            >
              <Settings className="w-5 h-5 text-[#4F4A4E]" />
            </button>
          </div>
        )}
        
        {/* Profile Avatar positioned over cover */}
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="relative">
            <Avatar 
              src={avatar}
              alt={name}
              size="xl"
              className="border-4 border-white shadow-lg"
              placeholder={
                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                  <div className="w-12 h-16 bg-blue-300 rounded-t-full" />
                </div>
              }
            />
          </div>
        </div>
      </div>
      
      {/* Profile Info */}
      <div className="pt-12 px-4 pb-6">
        <div className="text-center">
          <Typography variant="title" weight="black" className="text-[22px] leading-[30px] mb-1.5">
            {name}
          </Typography>
          
          {(username || joinDate) && (
            <div className="flex items-center justify-center gap-1.5 text-neutral-500">
              {username && (
                <Typography variant="caption" weight="semibold" className="text-[14px] leading-[19px]">
                  @{username}
                </Typography>
              )}
              
              {username && joinDate && (
                <div className="w-[3px] h-1 bg-neutral-500 rounded-full" />
              )}
              
              {joinDate && (
                <Typography variant="caption" weight="semibold" className="text-[14px] leading-[19px]">
                  Joined {joinDate}
                </Typography>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}