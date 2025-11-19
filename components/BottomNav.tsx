import React from 'react';
import { TrendingUp, Trophy, Newspaper } from 'lucide-react';
import { TabView } from '../types';

interface BottomNavProps {
  activeTab: TabView;
  onTabChange: (tab: TabView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const navItems = [
    { id: 'trends', label: 'Trends', icon: TrendingUp },
    { id: 'leaderboard', label: 'Rankings', icon: Trophy },
    { id: 'news', label: 'News', icon: Newspaper },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur-lg border-t border-gray-800 pb-safe z-50">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id as TabView)}
              className="flex flex-col items-center justify-center w-full h-full space-y-1 group"
            >
              <div className={`relative p-1 transition-all duration-300 ${isActive ? '-translate-y-1' : ''}`}>
                <Icon 
                  size={24} 
                  className={`transition-colors duration-300 ${
                    isActive ? 'text-neon-blue drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]' : 'text-gray-500 group-hover:text-gray-300'
                  }`} 
                  strokeWidth={isActive ? 2.5 : 2}
                />
                {isActive && (
                  <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-neon-blue rounded-full shadow-[0_0_4px_rgba(34,211,238,1)]"></span>
                )}
              </div>
              <span className={`text-[10px] font-medium transition-colors duration-300 ${
                isActive ? 'text-neon-blue' : 'text-gray-500'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};