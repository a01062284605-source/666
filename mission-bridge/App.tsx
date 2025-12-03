import React, { useState, useEffect } from 'react';
import { THEMES, INITIAL_MISSIONS } from './constants';
import { UserState, Mission } from './types';
import { generateDailyMissions } from './services/geminiService';
import { MissionCard } from './components/MissionCard';
import { Shop } from './components/Shop';
import { SocialFeed } from './components/SocialFeed';

// Default initial state
const DEFAULT_STATE: UserState = {
  credits: 0,
  completedCount: 0,
  streak: 0,
  lastLogin: new Date().toISOString().split('T')[0],
  unlockedThemes: ['default'],
  currentThemeId: 'default',
  missions: []
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'social' | 'shop' | 'settings'>('home');
  const [userState, setUserState] = useState<UserState>(DEFAULT_STATE);
  const [loading, setLoading] = useState(true);
  
  // UI States
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('missionBridgeState');
    if (saved) {
      try {
        setUserState(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load state", e);
      }
    }
    setLoading(false);
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('missionBridgeState', JSON.stringify(userState));
    }
  }, [userState, loading]);

  // Check for daily mission generation
  useEffect(() => {
    if (loading) return;

    const today = new Date().toISOString().split('T')[0];
    const lastLogin = userState.lastLogin;
    
    // If it's a new day or no missions exist
    if (lastLogin !== today || userState.missions.length === 0) {
      const initializeDailyData = async () => {
        const generatedMissions = await generateDailyMissions(userState.completedCount);
        
        setUserState(prev => ({
          ...prev,
          lastLogin: today,
          missions: generatedMissions
        }));
      };
      
      initializeDailyData();
    }
  }, [loading, userState.lastLogin, userState.completedCount]); // added completedCount dependency safely

  const activeTheme = THEMES.find(t => t.id === userState.currentThemeId) || THEMES[0];

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCompleteMission = (id: string) => {
    setUserState(prev => {
      const mission = prev.missions.find(m => m.id === id);
      if (!mission || mission.completed) return prev;

      showToast(`미션 완료! ${mission.reward} 포인트 획득!`);

      return {
        ...prev,
        credits: prev.credits + mission.reward,
        completedCount: prev.completedCount + 1,
        missions: prev.missions.map(m => m.id === id ? { ...m, completed: true } : m)
      };
    });
  };

  const handleBuyTheme = (themeId: string, cost: number) => {
    if (userState.credits >= cost && !userState.unlockedThemes.includes(themeId)) {
      setUserState(prev => ({
        ...prev,
        credits: prev.credits - cost,
        unlockedThemes: [...prev.unlockedThemes, themeId]
      }));
      showToast('새로운 테마를 구매했습니다!');
    }
  };

  const handleEquipTheme = (themeId: string) => {
    if (userState.unlockedThemes.includes(themeId)) {
      setUserState(prev => ({
        ...prev,
        currentThemeId: themeId
      }));
      showToast('테마가 적용되었습니다.');
    }
  };

  const handleReset = () => {
    setUserState({
      ...DEFAULT_STATE,
      missions: [] 
    });
    localStorage.removeItem('missionBridgeState');
    window.location.reload();
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50">Loading...</div>;

  return (
    <div className={`min-h-screen ${activeTheme.bgClass} transition-colors duration-500 pb-safe`}>
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex justify-between items-center shadow-sm">
        <h1 className={`text-xl font-bold ${activeTheme.colorClass} flex items-center`}>
          <i className={`fas ${activeTheme.icon} mr-2`}></i>
          Mission Bridge
        </h1>
        <div className="flex items-center space-x-3 text-sm font-medium">
          <div className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full flex items-center shadow-sm">
            <i className="fas fa-coins mr-1 text-yellow-600"></i> {userState.credits}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-md mx-auto p-4 min-h-[calc(100vh-140px)]">
        {activeTab === 'home' && (
          <div className="animate-fade-in pb-20">
            <div className="mb-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-gray-500 text-sm font-medium mb-1">오늘의 진행 상황</h2>
              <div className="flex items-end space-x-2 mb-2">
                <span className={`text-3xl font-bold ${activeTheme.colorClass}`}>
                  {userState.missions.filter(m => m.completed).length}
                </span>
                <span className="text-gray-400 text-lg mb-1">/ {userState.missions.length}</span>
              </div>
              <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${activeTheme.buttonClass}`}
                  style={{ width: `${(userState.missions.filter(m => m.completed).length / (userState.missions.length || 1)) * 100}%` }}
                ></div>
              </div>
              {userState.missions.every(m => m.completed) && userState.missions.length > 0 && (
                <div className="mt-4 p-3 bg-green-50 text-green-700 rounded-lg text-sm flex items-center animate-bounce-short">
                  <i className="fas fa-trophy mr-2"></i>
                  <span>오늘의 모든 미션을 완료했어요! 멋져요!</span>
                </div>
              )}
            </div>

            <h3 className="text-lg font-bold text-gray-800 mb-4 px-1">오늘의 미션</h3>
            {userState.missions.length === 0 ? (
               <div className="text-center py-10 text-gray-400">
                 <i className="fas fa-spinner fa-spin text-2xl mb-2"></i>
                 <p>새로운 미션을 생성중입니다...</p>
               </div>
            ) : (
              userState.missions.map(mission => (
                <MissionCard 
                  key={mission.id} 
                  mission={mission} 
                  theme={activeTheme}
                  onComplete={handleCompleteMission}
                />
              ))
            )}
          </div>
        )}

        {activeTab === 'social' && (
          <div className="animate-fade-in">
             <SocialFeed theme={activeTheme} />
          </div>
        )}

        {activeTab === 'shop' && (
          <div className="animate-fade-in">
            <Shop 
              currentCredits={userState.credits}
              unlockedThemes={userState.unlockedThemes}
              currentThemeId={userState.currentThemeId}
              onBuy={handleBuyTheme}
              onEquip={handleEquipTheme}
              theme={activeTheme}
            />
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="animate-fade-in space-y-4 pb-20">
             <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-800 mb-4">설정</h2>
                
                <div className="mb-6">
                  <h3 className="font-semibold text-gray-700 mb-2">앱 정보</h3>
                  <div className="text-sm text-gray-500 space-y-1">
                    <p>버전: 1.0.0</p>
                    <p>총 완료한 미션: {userState.completedCount}개</p>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <h3 className="font-semibold text-gray-700 mb-2">데이터 관리</h3>
                  <p className="text-xs text-gray-500 mb-4">
                    앱을 초기화하면 획득한 크레딧, 테마, 미션 기록이 모두 삭제됩니다.
                  </p>
                  <button 
                    onClick={() => setShowResetConfirm(true)}
                    className="w-full py-3 rounded-xl bg-red-50 text-red-600 font-medium hover:bg-red-100 transition-colors"
                  >
                    <i className="fas fa-trash-alt mr-2"></i>
                    모든 데이터 초기화
                  </button>
                </div>
             </div>
          </div>
        )}
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40">
        <div className="max-w-md mx-auto flex justify-around">
          <button 
            onClick={() => setActiveTab('home')}
            className={`p-4 flex flex-col items-center space-y-1 w-full transition-colors ${activeTab === 'home' ? activeTheme.colorClass : 'text-gray-400 hover:text-gray-600'}`}
          >
            <i className="fas fa-home text-xl"></i>
            <span className="text-[10px] font-medium">홈</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('social')}
            className={`p-4 flex flex-col items-center space-y-1 w-full transition-colors ${activeTab === 'social' ? activeTheme.colorClass : 'text-gray-400 hover:text-gray-600'}`}
          >
            <i className="fas fa-users text-xl"></i>
            <span className="text-[10px] font-medium">커뮤니티</span>
          </button>

          <button 
            onClick={() => setActiveTab('shop')}
            className={`p-4 flex flex-col items-center space-y-1 w-full transition-colors ${activeTab === 'shop' ? activeTheme.colorClass : 'text-gray-400 hover:text-gray-600'}`}
          >
            <i className="fas fa-store text-xl"></i>
            <span className="text-[10px] font-medium">상점</span>
          </button>

          <button 
            onClick={() => setActiveTab('settings')}
            className={`p-4 flex flex-col items-center space-y-1 w-full transition-colors ${activeTab === 'settings' ? activeTheme.colorClass : 'text-gray-400 hover:text-gray-600'}`}
          >
            <i className="fas fa-cog text-xl"></i>
            <span className="text-[10px] font-medium">설정</span>
          </button>
        </div>
      </nav>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-full shadow-lg text-sm z-50 animate-slide-up flex items-center">
          <i className="fas fa-check-circle mr-2 text-green-400"></i>
          {toastMessage}
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="text-lg font-bold text-gray-900 mb-2">정말 초기화하시겠습니까?</h3>
            <p className="text-gray-600 text-sm mb-6">
              모든 미션 기록과 보유한 크레딧, 구매한 테마가 사라지며 복구할 수 없습니다.
            </p>
            <div className="flex space-x-3">
              <button 
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-2.5 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors"
              >
                취소
              </button>
              <button 
                onClick={handleReset}
                className="flex-1 py-2.5 bg-red-500 text-white font-medium rounded-xl hover:bg-red-600 transition-colors shadow-lg shadow-red-500/30"
              >
                초기화
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;