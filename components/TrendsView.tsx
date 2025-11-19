import React from 'react';
import { TRENDS_DATA, NEWS_DATA } from '../constants';
import { TrendingUp, ArrowRight, Activity, Zap } from 'lucide-react';

export const TrendsView: React.FC = () => {
  return (
    <div className="space-y-6 pb-24 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Hero Section */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white flex items-center">
          <Activity className="mr-2 text-neon-blue" size={24} />
          Market Pulse
        </h2>
        <span className="text-xs text-gray-400 px-3 py-1 bg-surface rounded-full border border-gray-700">
          Updated: Just now
        </span>
      </div>

      {/* Trends List */}
      {TRENDS_DATA.map((trend, index) => {
        const relatedNews = NEWS_DATA.find(n => n.id === trend.relatedNewsId);
        
        return (
          <div 
            key={trend.id}
            className="bg-surface border border-gray-800 rounded-2xl overflow-hidden hover:border-gray-600 transition-all group relative"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Trend Header */}
            <div className="p-4 border-b border-gray-800 bg-gradient-to-r from-background to-surface">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                     <span className="text-neon-purple text-xs font-bold uppercase tracking-wider">Topic</span>
                     <span className={`text-[10px] px-1.5 py-0.5 rounded border ${
                       trend.sentiment === 'Positive' ? 'text-green-400 border-green-400/30 bg-green-400/10' :
                       trend.sentiment === 'Volatile' ? 'text-orange-400 border-orange-400/30 bg-orange-400/10' :
                       'text-gray-400 border-gray-600'
                     }`}>
                       {trend.sentiment}
                     </span>
                  </div>
                  <h3 className="font-bold text-lg text-white">{trend.topic}</h3>
                </div>
                <div className="text-right">
                   <div className="text-xl font-bold text-neon-blue">{trend.growth}</div>
                   <div className="text-[10px] text-gray-500">Weekly Volume</div>
                </div>
              </div>
              
              {/* Progress Bar representing Volume */}
              <div className="mt-3 h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-neon-blue to-neon-purple" 
                  style={{ width: `${trend.volume}%` }}
                ></div>
              </div>
            </div>

            {/* Trend Body */}
            <div className="p-4">
              <p className="text-sm text-gray-300 leading-relaxed mb-4">
                {trend.summary}
              </p>
              
              {/* Related News Snippet */}
              {relatedNews && (
                <div className="bg-background/50 rounded-lg p-3 border border-gray-800 flex items-start space-x-3 cursor-pointer hover:bg-background transition-colors">
                  <Zap size={16} className="text-yellow-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-[10px] text-gray-500 mb-0.5">Driving this trend</div>
                    <div className="text-xs font-medium text-white line-clamp-1">{relatedNews.title}</div>
                  </div>
                  <ArrowRight size={14} className="text-gray-600 mt-2" />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
