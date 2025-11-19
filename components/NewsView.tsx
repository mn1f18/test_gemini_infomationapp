import React from 'react';
import { NEWS_DATA } from '../constants';
import { Clock, ArrowRight, Zap } from 'lucide-react';
import { NewsItem } from '../types';

interface NewsViewProps {
  onNewsClick: (news: NewsItem) => void;
  selectedCategory: string;
}

export const NewsView: React.FC<NewsViewProps> = ({ onNewsClick, selectedCategory }) => {
  // Filter news based on selected category
  const filteredNews = selectedCategory === 'All' 
    ? NEWS_DATA 
    : NEWS_DATA.filter(news => news.category === selectedCategory || news.tags.includes(selectedCategory));

  return (
    <div className="space-y-4 pb-24 animate-in fade-in slide-in-from-right-4 duration-500">
        {filteredNews.length === 0 && (
          <div className="text-center py-10 text-gray-500">
            No news found for this category.
          </div>
        )}

        {filteredNews.map((news) => (
            <article 
                key={news.id}
                onClick={() => onNewsClick(news)}
                className="bg-surface border border-gray-800 rounded-xl overflow-hidden hover:border-neon-blue/50 transition-all group cursor-pointer relative"
            >
                {/* Importance Indicator */}
                {news.importance === 'High' && (
                  <div className="absolute top-0 right-0 p-2 z-10">
                    <span className="flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-purple opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-purple"></span>
                    </span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row p-3 sm:space-x-4 space-y-3 sm:space-y-0">
                    {/* Thumbnail (Mobile: full width, Desktop: fixed) */}
                    <div className="w-full sm:w-28 h-32 sm:h-28 flex-shrink-0 rounded-lg overflow-hidden bg-gray-900 relative">
                        <img 
                            src={news.imageUrl} 
                            alt={news.title}
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" 
                        />
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2">
                           <span className="text-[10px] font-bold text-white uppercase tracking-wider">{news.category}</span>
                        </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                             <h3 className="text-sm font-semibold text-gray-100 leading-snug line-clamp-2 group-hover:text-neon-blue transition-colors mb-2">
                                {news.title}
                             </h3>
                             {/* Tags Row */}
                             <div className="flex flex-wrap gap-1 mb-2">
                               {news.tags.slice(0, 2).map(tag => (
                                 <span key={tag} className="px-1.5 py-0.5 bg-gray-800 rounded text-[10px] text-gray-400 border border-gray-700">
                                   {tag}
                                 </span>
                               ))}
                             </div>
                        </div>
                        
                        <div className="flex items-center justify-between mt-1">
                            <div className="flex items-center space-x-2 text-[11px] text-gray-500">
                                <span className="font-medium text-gray-400">{news.source}</span>
                                <span>•</span>
                                <div className="flex items-center">
                                    <Clock size={10} className="mr-1" />
                                    {news.publishDate}
                                </div>
                            </div>
                            <div className="flex items-center text-neon-blue text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-[-10px] group-hover:translate-x-0 duration-300">
                               Read <ArrowRight size={12} className="ml-1" />
                            </div>
                        </div>
                    </div>
                </div>
            </article>
        ))}
    </div>
  );
};
