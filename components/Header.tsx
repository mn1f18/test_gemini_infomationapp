import React from 'react';
import { Settings, Search } from 'lucide-react';
import { CATEGORIES } from '../constants';

interface HeaderProps {
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <header className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-gray-800 pb-2">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-6 bg-gradient-to-b from-neon-blue to-neon-purple rounded-full"></div>
          <h1 className="text-xl font-bold tracking-wide text-white">AI Insight</h1>
        </div>
        <button className="p-2 rounded-full hover:bg-surface transition-colors text-gray-400 hover:text-white">
          <Settings size={20} />
        </button>
      </div>

      {/* Search Bar */}
      <div className="px-4 mb-3">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-gray-500 group-focus-within:text-neon-blue transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Search topics, news..."
            className="w-full pl-10 pr-4 py-2 bg-surface border border-gray-700 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/50 focus:ring-1 focus:ring-neon-blue/50 transition-all"
          />
        </div>
      </div>

      {/* Categories Scroll */}
      <div className="w-full overflow-x-auto no-scrollbar px-4 pb-1">
        <div className="flex space-x-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/50 text-neon-blue shadow-[0_0_10px_rgba(34,211,238,0.2)]'
                  : 'bg-surface border border-gray-700 text-gray-400 hover:border-gray-600 hover:text-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
