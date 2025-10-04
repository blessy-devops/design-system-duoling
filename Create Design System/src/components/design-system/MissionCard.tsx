import React from 'react';
import { Check } from 'lucide-react';

interface MissionCardProps {
  type: 'financeira' | 'profissional' | 'pessoal' | 'afiliado';
  title: string;
  description: string;
  completed?: boolean;
  onToggle?: () => void;
}

const typeConfig = {
  financeira: {
    color: 'prosperity-green',
    bgColor: '#2a9d8f',
    icon: '💰',
  },
  profissional: {
    color: 'prosperity-blue',
    bgColor: '#4a90e2',
    icon: '💼',
  },
  pessoal: {
    color: 'prosperity-purple',
    bgColor: '#7b68ee',
    icon: '🌟',
  },
  afiliado: {
    color: 'prosperity-gold',
    bgColor: '#f4a261',
    icon: '🤝',
  },
};

export const MissionCard: React.FC<MissionCardProps> = ({
  type,
  title,
  description,
  completed = false,
  onToggle,
}) => {
  const config = typeConfig[type];
  
  return (
    <div 
      className={`bg-[#1a2742] rounded-xl p-4 border-2 transition-all cursor-pointer ${
        completed 
          ? 'border-[#2d3748] opacity-75' 
          : 'border-[#2d3748] hover:border-[#2a3f5f]'
      }`}
      onClick={onToggle}
      style={completed ? {} : { borderColor: config.bgColor + '40' }}
    >
      <div className="flex items-start gap-3">
        <div className={`text-2xl flex-shrink-0 ${completed ? 'grayscale' : ''}`}>
          {config.icon}
        </div>
        
        <div className="flex-1">
          <h4 className={`font-bold mb-1 ${completed ? 'line-through text-[#9aa0a6]' : 'text-[#e8eaed]'}`}>
            {title}
          </h4>
          <p className="text-sm text-[#9aa0a6] leading-relaxed">
            {description}
          </p>
        </div>
        
        <div 
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
            completed 
              ? 'border-[#2d3748]' 
              : 'border-[#2d3748]'
          }`}
          style={completed ? { backgroundColor: config.bgColor, borderColor: config.bgColor } : {}}
        >
          {completed && <Check className="w-4 h-4 text-white" />}
        </div>
      </div>
    </div>
  );
};
