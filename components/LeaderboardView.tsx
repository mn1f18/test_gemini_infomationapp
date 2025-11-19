import React, { useState } from 'react';
import { LEADERBOARD_DATA } from '../constants';
import { Trophy, Cpu, DollarSign, Layers } from 'lucide-react';

export const LeaderboardView: React.FC = () => {
  const [metricMode, setMetricMode] = useState<'performance' | 'cost' | 'context'>('performance');

  return (
    <div className="pb-24 animate-in fade-in zoom-in-95 duration-500">
      
      {/* Header & Controls */}
      <div className="bg-surface border border-gray-800 rounded-xl p-4 mb-6">
        <div className="flex items-center justify-between mb-4">
           <div className="flex items-center space-x-2">
             <Trophy className="text-yellow-500" size={20} />
             <h2 className="text-white font-bold">Model Arena</h2>
           </div>
           <span className="text-[10px] text-gray-500">Updated: Nov 2025</span>
        </div>
        
        {/* Toggle Switches */}
        <div className="grid grid-cols-3 gap-1 bg-background rounded-lg p-1 border border-gray-700">
          <button 
            onClick={() => setMetricMode('performance')}
            className={`flex items-center justify-center py-2 rounded-md text-[10px] font-medium transition-all ${
              metricMode === 'performance' ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <Cpu size={12} className="mr-1" /> Performance
          </button>
          <button 
            onClick={() => setMetricMode('cost')}
            className={`flex items-center justify-center py-2 rounded-md text-[10px] font-medium transition-all ${
              metricMode === 'cost' ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <DollarSign size={12} className="mr-1" /> Cost
          </button>
          <button 
            onClick={() => setMetricMode('context')}
            className={`flex items-center justify-center py-2 rounded-md text-[10px] font-medium transition-all ${
              metricMode === 'context' ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <Layers size={12} className="mr-1" /> Context
          </button>
        </div>
      </div>

      {/* Rankings List */}
      <div className="space-y-3">
        {LEADERBOARD_DATA.map((item, index) => (
          <div 
            key={item.name} 
            className="bg-surface border border-gray-800 rounded-xl p-4 flex items-center space-x-4 hover:border-gray-700 transition-colors"
          >
            {/* Rank Badge */}
            <div className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg font-bold text-sm ${
                index === 0 
                    ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30' 
                    : index === 1 
                    ? 'bg-gray-300/20 text-gray-300 border border-gray-300/30' 
                    : index === 2 
                    ? 'bg-orange-600/20 text-orange-600 border border-orange-600/30' 
                    : 'bg-gray-800 text-gray-500 border border-gray-700'
            }`}>
              {item.rank}
            </div>

            {/* Model Info */}
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <div>
                   <h3 className="font-bold text-white text-sm truncate">{item.name}</h3>
                   <p className="text-[10px] text-gray-500">{item.provider} • {item.type}</p>
                </div>
                {/* Right side metric display based on mode */}
                <div className="text-right">
                   {metricMode === 'performance' && (
                     <div>
                       <div className="text-sm font-mono font-bold text-neon-blue">{item.metrics.mmlu}</div>
                       <div className="text-[9px] text-gray-500">MMLU</div>
                     </div>
                   )}
                   {metricMode === 'cost' && (
                     <div>
                       <div className="text-sm font-mono font-bold text-green-400">${item.metrics.priceInput}</div>
                       <div className="text-[9px] text-gray-500">/1M in</div>
                     </div>
                   )}
                   {metricMode === 'context' && (
                     <div>
                       <div className="text-sm font-mono font-bold text-neon-purple">{item.metrics.contextWindow}</div>
                       <div className="text-[9px] text-gray-500">Tokens</div>
                     </div>
                   )}
                </div>
              </div>

              {/* Visual Bar */}
              <div className="mt-2 h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                 <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                       metricMode === 'performance' ? 'bg-neon-blue' : 
                       metricMode === 'cost' ? 'bg-green-400' : 'bg-neon-purple'
                    }`} 
                    style={{ 
                        width: metricMode === 'performance' ? `${(item.metrics.mmlu / 100) * 100}%` :
                               metricMode === 'cost' ? `${(item.metrics.priceInput / 5) * 100}%` :
                               metricMode === 'context' ? '90%' : '50%' 
                    }}
                 ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
