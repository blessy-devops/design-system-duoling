import React from 'react';
import { Sparkles, Check } from 'lucide-react';

interface WisdomCardProps {
  titulo: string;
  texto: string;
  reflexao: string;
  acao: string;
  completed?: boolean;
  onToggle?: () => void;
}

export const WisdomCard: React.FC<WisdomCardProps> = ({
  titulo,
  texto,
  reflexao,
  acao,
  completed = false,
  onToggle,
}) => {
  return (
    <div 
      className={`bg-[#1a2742] rounded-xl p-5 border-2 border-[#f4a261] transition-all cursor-pointer ${
        completed ? 'opacity-75' : 'shadow-lg shadow-[#f4a261]/10'
      }`}
      onClick={onToggle}
    >
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 bg-[#f4a261] rounded-full flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-5 h-5 text-[#151f32]" />
        </div>
        <div className="flex-1">
          <div className="text-xs font-bold text-[#f4a261] uppercase tracking-wide mb-1">
            Pílula de Sabedoria
          </div>
          <h3 className={`text-lg font-black ${completed ? 'line-through text-[#9aa0a6]' : 'text-[#f4a261]'}`}>
            {titulo}
          </h3>
        </div>
        <div 
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
            completed 
              ? 'bg-[#f4a261] border-[#f4a261]' 
              : 'border-[#2d3748]'
          }`}
        >
          {completed && <Check className="w-4 h-4 text-[#151f32]" />}
        </div>
      </div>
      
      <div className="space-y-3">
        <div>
          <p className="text-[#e8eaed] font-medium italic">
            "{texto}"
          </p>
        </div>
        
        <div className="bg-[#151f32] rounded-lg p-3">
          <p className="text-sm text-[#9aa0a6] leading-relaxed">
            {reflexao}
          </p>
        </div>
        
        <div className="bg-[#f4a261]/10 border border-[#f4a261]/30 rounded-lg p-3">
          <div className="text-xs font-bold text-[#f4a261] uppercase tracking-wide mb-1">
            Ação de Hoje
          </div>
          <p className="text-sm text-[#e8eaed]">
            {acao}
          </p>
        </div>
      </div>
    </div>
  );
};
