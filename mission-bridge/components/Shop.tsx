import React from 'react';
import { Theme } from '../types';
import { THEMES } from '../constants';

interface ShopProps {
  currentCredits: number;
  unlockedThemes: string[];
  currentThemeId: string;
  onBuy: (themeId: string, cost: number) => void;
  onEquip: (themeId: string) => void;
  theme: Theme;
}

export const Shop: React.FC<ShopProps> = ({ 
  currentCredits, 
  unlockedThemes, 
  currentThemeId, 
  onBuy, 
  onEquip,
  theme: activeTheme
}) => {
  return (
    <div className="space-y-6 pb-20">
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
        <p className="text-gray-500 text-sm mb-1">보유 크레딧</p>
        <div className="text-3xl font-bold text-gray-800 flex justify-center items-center">
          <i className="fas fa-coins text-yellow-500 mr-2 text-2xl"></i>
          {currentCredits}
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-800 px-2">테마 상점</h2>
      
      <div className="grid grid-cols-1 gap-4">
        {THEMES.map((item) => {
          const isUnlocked = unlockedThemes.includes(item.id);
          const isEquipped = currentThemeId === item.id;
          const canAfford = currentCredits >= item.cost;

          return (
            <div key={item.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl ${item.bgClass} ${item.colorClass}`}>
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">{item.name}</h3>
                  <p className="text-xs text-gray-500">{item.description}</p>
                </div>
              </div>

              <div>
                {isEquipped ? (
                  <button disabled className="px-4 py-2 rounded-lg bg-gray-100 text-gray-400 text-xs font-bold">
                    사용 중
                  </button>
                ) : isUnlocked ? (
                  <button 
                    onClick={() => onEquip(item.id)}
                    className={`px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-bold`}
                  >
                    장착하기
                  </button>
                ) : (
                  <button 
                    onClick={() => onBuy(item.id, item.cost)}
                    disabled={!canAfford}
                    className={`
                      px-4 py-2 rounded-lg text-xs font-bold flex items-center
                      ${canAfford ? 'bg-yellow-400 hover:bg-yellow-500 text-white shadow-sm' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
                    `}
                  >
                    <i className="fas fa-coins mr-1"></i> {item.cost}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};