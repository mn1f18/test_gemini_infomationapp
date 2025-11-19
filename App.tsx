import React, { useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { TrendsView } from './components/TrendsView';
import { LeaderboardView } from './components/LeaderboardView';
import { NewsView } from './components/NewsView';
import { NewsDetailView } from './components/NewsDetailView';
import { TabView, NewsItem } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<TabView>('trends');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedNewsItem, setSelectedNewsItem] = useState<NewsItem | null>(null);

  const handleNewsClick = (news: NewsItem) => {
    setSelectedNewsItem(news);
  };

  const closeNewsDetail = () => {
    setSelectedNewsItem(null);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'trends':
        return <TrendsView />;
      case 'leaderboard':
        return <LeaderboardView />;
      case 'news':
        return <NewsView onNewsClick={handleNewsClick} selectedCategory={selectedCategory} />;
      default:
        return <TrendsView />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-white selection:bg-neon-blue selection:text-black">
      
      {/* Header is hidden when in detail view to give full focus */}
      {!selectedNewsItem && (
        <Header 
          selectedCategory={selectedCategory} 
          onSelectCategory={setSelectedCategory} 
        />
      )}

      <main className="px-4 pt-4 max-w-md mx-auto min-h-screen relative">
        {/* Dynamic Content */}
        {renderContent()}
      </main>

      {/* Bottom Nav hidden when in detail view */}
      {!selectedNewsItem && (
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      )}
      
      {/* Background Glow Effect */}
      <div className="fixed top-0 left-0 right-0 h-96 bg-neon-blue/5 blur-[120px] rounded-full pointer-events-none -z-10 transform -translate-y-1/2"></div>

      {/* Detail View Overlay */}
      {selectedNewsItem && (
        <NewsDetailView news={selectedNewsItem} onBack={closeNewsDetail} />
      )}
    </div>
  );
}

export default App;
