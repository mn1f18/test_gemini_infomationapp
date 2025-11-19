import React from 'react';
import { ArrowLeft, Calendar, Globe, Share2, Tag, ExternalLink, Zap } from 'lucide-react';
import { NewsItem } from '../types';

interface NewsDetailViewProps {
  news: NewsItem;
  onBack: () => void;
}

export const NewsDetailView: React.FC<NewsDetailViewProps> = ({ news, onBack }) => {
  // Format content paragraphs - handling double newlines better for the real data provided
  const paragraphs = news.content.split('\n').filter(p => p.trim() !== '');

  return (
    <div className="fixed inset-0 z-[60] bg-background flex flex-col animate-in slide-in-from-bottom-10 duration-300 overflow-y-auto">
      {/* Sticky Header */}
      <div className="sticky top-0 bg-background/95 backdrop-blur-xl border-b border-gray-800 p-4 flex justify-between items-center z-20">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 hover:bg-surface rounded-full transition-colors text-gray-300"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex space-x-2">
           <button className="p-2 hover:bg-surface rounded-full text-gray-400 transition-colors">
             <Share2 size={20} />
           </button>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-64 w-full shrink-0">
        <img 
          src={news.imageUrl} 
          alt={news.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4">
            <div className="flex flex-wrap gap-2 mb-3">
                 <span className="px-2 py-1 bg-neon-blue/20 border border-neon-blue/50 text-neon-blue text-xs font-bold rounded-full uppercase tracking-wider backdrop-blur-sm">
                    {news.category}
                 </span>
                 {news.importance === 'High' && (
                     <span className="px-2 py-1 bg-neon-purple/20 border border-neon-purple/50 text-neon-purple text-xs font-bold rounded-full uppercase tracking-wider backdrop-blur-sm flex items-center">
                        High Priority
                     </span>
                 )}
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-white leading-tight shadow-black drop-shadow-lg line-clamp-3">
                {news.title}
            </h1>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-6 space-y-6 max-w-2xl mx-auto w-full">
        
        {/* Metadata */}
        <div className="flex items-center justify-between text-sm text-gray-400 border-b border-gray-800 pb-4">
            <div className="flex items-center space-x-4">
                <div className="flex items-center text-gray-300 font-medium">
                    <Globe size={14} className="mr-1.5" />
                    {news.source}
                </div>
                <div className="flex items-center">
                    <Calendar size={14} className="mr-1.5" />
                    {news.publishDate}
                </div>
            </div>
        </div>

        {/* Text Content */}
        <div className="space-y-4 text-gray-300 leading-relaxed text-base font-light text-justify">
            {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
            ))}
        </div>

        {/* Impact Factors */}
        {news.impactFactors.length > 0 && (
            <div className="bg-surface/50 border border-gray-800 rounded-xl p-4 mt-6">
                <h3 className="text-sm font-semibold text-white mb-3 flex items-center">
                    <Zap size={16} className="text-yellow-400 mr-2" />
                    Key Impact Factors
                </h3>
                <div className="flex flex-wrap gap-2">
                    {news.impactFactors.map(factor => (
                        <span key={factor} className="px-3 py-1 bg-gray-800 text-gray-300 text-xs rounded-md border border-gray-700">
                            {factor}
                        </span>
                    ))}
                </div>
            </div>
        )}

        {/* Tags */}
        <div className="pt-4">
            <div className="flex flex-wrap gap-2">
                {news.tags.map(tag => (
                    <div key={tag} className="flex items-center text-xs text-neon-blue hover:underline cursor-pointer px-2 py-1 bg-neon-blue/5 rounded">
                        <Tag size={12} className="mr-1" />
                        #{tag}
                    </div>
                ))}
            </div>
        </div>

        {/* External Link */}
        {news.url && (
            <a 
                href={news.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block w-full bg-white text-black font-bold text-center py-3 rounded-xl mt-8 hover:bg-gray-200 transition-colors flex items-center justify-center shadow-lg"
            >
                Read Original Source
                <ExternalLink size={16} className="ml-2" />
            </a>
        )}
        
        <div className="h-12"></div>
      </div>
    </div>
  );
};
