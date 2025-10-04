import React from 'react';
import { Calendar, Flame } from 'lucide-react';

interface DayHeaderProps {
  currentDay: number;
  totalDays: number;
  streak: number;
  weekTheme?: string;
}

export const DayHeader: React.FC<DayHeaderProps> = ({
  currentDay,
  totalDays,
  streak,
  weekTheme,
}) => {
  const progress = (currentDay / totalDays) * 100;
  
  return (
    <div className="bg-[#1a2742] rounded-xl p-4 border border-[#2d3748]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-[#4a90e2]" />
          <div>
            <div className="text-xs text-[#9aa0a6] uppercase tracking-wide">
              Dia {currentDay} de {totalDays}
            </div>
            {weekTheme && (
              <div className="text-sm font-bold text-[#e8eaed]">
                {weekTheme}
              </div>
            )}
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-[#e76f51]/10 px-3 py-1.5 rounded-full">
          <Flame className="w-4 h-4 text-[#e76f51]" />
          <span className="text-sm font-bold text-[#e76f51]">
            {streak} dias
          </span>
        </div>
      </div>
      
      <div className="w-full bg-[#223052] rounded-full h-2 overflow-hidden">
        <div 
          className="bg-[#2a9d8f] h-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
