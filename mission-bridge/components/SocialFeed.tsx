import React, { useState, useEffect } from 'react';
import { FeedItem, Theme } from '../types';
import { ALIAS_NOUNS, ALIAS_PREFIXES } from '../constants';

interface SocialFeedProps {
  theme: Theme;
}

export const SocialFeed: React.FC<SocialFeedProps> = ({ theme }) => {
  const [feed, setFeed] = useState<FeedItem[]>([]);

  // Generate some fake feed data on mount
  useEffect(() => {
    const generateFakeFeed = () => {
      const items: FeedItem[] = [];
      for (let i = 0; i < 5; i++) {
        items.push({
          id: `feed-${i}`,
          userAlias: `${ALIAS_PREFIXES[Math.floor(Math.random() * ALIAS_PREFIXES.length)]} ${ALIAS_NOUNS[Math.floor(Math.random() * ALIAS_NOUNS.length)]}`,
          missionTitle: ['하늘 보기', '물 마시기', '스트레칭 하기', '일기 쓰기', '책상 정리'][Math.floor(Math.random() * 5)],
          timestamp: Date.now() - Math.floor(Math.random() * 10000000),
          cheers: Math.floor(Math.random() * 20)
        });
      }
      return items.sort((a, b) => b.timestamp - a.timestamp);
    };
    setFeed(generateFakeFeed());
  }, []);

  const handleCheer = (id: string) => {
    setFeed(prev => prev.map(item => 
      item.id === id ? { ...item, cheers: item.cheers + 1 } : item
    ));
  };

  const getTimeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return '방금 전';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}분 전`;
    const hours = Math.floor(minutes / 60);
    return `${hours}시간 전`;
  };

  return (
    <div className="space-y-4 pb-20">
      <div className={`p-6 rounded-2xl ${theme.bgClass} bg-opacity-50 text-center mb-6`}>
        <h2 className={`text-xl font-bold mb-2 ${theme.colorClass}`}>함께하는 브릿지</h2>
        <p className="text-sm text-gray-600">
          다른 사람들의 작은 성공을 응원해주세요.<br/>
          익명으로 서로에게 힘이 되어줍니다.
        </p>
      </div>

      {feed.map((item) => (
        <div key={item.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                <i className="fas fa-user-secret"></i>
              </div>
              <div>
                <p className="text-sm font-bold text-gray-800">{item.userAlias}</p>
                <p className="text-xs text-gray-400">{getTimeAgo(item.timestamp)}</p>
              </div>
            </div>
          </div>
          
          <div className="pl-10 mb-3">
            <p className="text-gray-600 text-sm">
              <span className={`font-semibold ${theme.colorClass}`}>"{item.missionTitle}"</span> 미션을 완료했습니다!
            </p>
          </div>

          <div className="pl-10 flex items-center space-x-4">
            <button 
              onClick={() => handleCheer(item.id)}
              className="group flex items-center space-x-1 text-gray-400 hover:text-pink-500 transition-colors"
            >
              <i className="fas fa-heart group-hover:scale-110 transition-transform"></i>
              <span className="text-xs">{item.cheers} 응원</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};