import React from 'react';
import { Mission, Theme } from '../types';

interface MissionCardProps {
  mission: Mission;
  theme: Theme;
  onComplete: (id: string) => void;
}

export const MissionCard: React.FC<MissionCardProps> = ({ mission, theme, onComplete }) => {
  return (
    <div className={`
      relative overflow-hidden rounded-2xl p-6 mb-4 shadow-sm border transition-all duration-300
      ${mission.completed 
        ? 'bg-gray-100 border-gray-200 opacity-80' 
        : 'bg-white border-transparent hover:shadow-md transform hover:-translate-y-1'
      }
    `}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex items-center space-x-2">
          <span className={`
            px-2 py-0.5 text-xs font-semibold rounded-full
            ${mission.difficulty === 'Easy' ? 'bg-green-100 text-green-700' : 
              mission.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 
              'bg-red-100 text-red-700'}
          `}>
            {mission.difficulty === 'Easy' ? '쉬움' : mission.difficulty === 'Medium' ? '보통' : '도전'}
          </span>
          <span className="text-xs text-gray-400">
            <i className="fas fa-coins text-yellow-500 mr-1"></i>
            {mission.reward} P
          </span>
        </div>
        
        {mission.completed && (
          <div className="text-green-500 text-xl animate-bounce-short">
            <i className="fas fa-check-circle"></i>
          </div>
        )}
      </div>

      <h3 className={`text-lg font-bold mb-2 ${mission.completed ? 'text-gray-500 line-through' : 'text-gray-800'}`}>
        {mission.title}
      </h3>
      <p className={`text-sm mb-4 ${mission.completed ? 'text-gray-400' : 'text-gray-600'}`}>
        {mission.description}
      </p>

      {!mission.completed && (
        <button
          onClick={() => onComplete(mission.id)}
          className={`
            w-full py-2.5 rounded-xl font-semibold transition-all duration-200 active:scale-95
            ${theme.buttonClass} shadow-lg shadow-indigo-500/20
          `}
        >
          미션 완료하기
        </button>
      )}
      
      {mission.completed && (
        <div className="w-full py-2.5 text-center text-sm font-medium text-gray-500 bg-gray-50 rounded-xl">
          완료된 미션입니다
        </div>
      )}
    </div>
  );
};