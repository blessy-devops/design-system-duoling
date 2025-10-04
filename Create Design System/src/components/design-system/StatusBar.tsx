import React from 'react';
import { Wifi, Battery } from 'lucide-react';
import { cn } from '../ui/utils';

interface StatusBarProps {
  time?: string;
  batteryLevel?: number;
  signalStrength?: number;
  wifiStrength?: number;
  className?: string;
}

export function StatusBar({
  time = '9:41',
  batteryLevel = 80,
  signalStrength = 4,
  wifiStrength = 3,
  className
}: StatusBarProps) {
  return (
    <div className={cn(
      'flex items-center justify-between h-[54px] px-4 py-3 bg-white text-[#454a53]',
      className
    )}>
      {/* Time */}
      <div className="flex-1">
        <span className="text-[17px] font-semibold">
          {time}
        </span>
      </div>
      
      {/* Status Icons */}
      <div className="flex items-center gap-1.5">
        {/* Signal Strength */}
        <div className="flex items-end gap-0.5 h-3">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={cn(
                'w-1 bg-black rounded-sm',
                {
                  'h-1': i === 0,
                  'h-1.5': i === 1, 
                  'h-2': i === 2,
                  'h-2.5': i === 3,
                },
                i < signalStrength ? 'opacity-100' : 'opacity-30'
              )}
            />
          ))}
        </div>
        
        {/* WiFi */}
        <Wifi className="w-4 h-3 text-black" />
        
        {/* Battery */}
        <div className="flex items-center gap-0.5">
          <div className="relative w-6 h-3 rounded-sm border border-black/35">
            <div 
              className="absolute left-0.5 top-0.5 bottom-0.5 bg-black rounded-sm transition-all"
              style={{ width: `${Math.max(0, batteryLevel - 8)}%` }}
            />
          </div>
          <div className="w-0.5 h-1.5 bg-black/40 rounded-sm" />
        </div>
      </div>
    </div>
  );
}