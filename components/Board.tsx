
import React, { useState, useMemo } from 'react';
import { VisionItem, GoalCategory } from '../types';
import { VisionCard } from './VisionCard';

interface BoardProps {
  items: VisionItem[];
  onDeleteItem: (id: string) => void;
  onEnlargeItem: (item: VisionItem) => void;
}

export const Board: React.FC<BoardProps> = ({ items, onDeleteItem, onEnlargeItem }) => {
  const [activeCategory, setActiveCategory] = useState<GoalCategory | 'All'>('All');

  const categories = ['All', ...Object.values(GoalCategory)];

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter(item => item.category === activeCategory);
  }, [items, activeCategory]);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center px-4">
        <div className="w-24 h-24 bg-white/5 rounded-[2rem] flex items-center justify-center mb-8 border border-white/10 animate-pulse">
          <svg className="w-12 h-12 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <h2 className="text-3xl font-outfit font-bold text-white mb-3">Begin Your 2026 Journey</h2>
        <p className="text-gray-500 max-w-sm font-light">
          Your board is currently a blank canvas. Start manifesting by adding your first vision below.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Category Filter Bar */}
      <div className="flex items-center justify-center flex-wrap gap-2 px-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat as any)}
            className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 border ${
              activeCategory === cat
                ? 'bg-blue-600 border-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] scale-105'
                : 'bg-white/5 border-white/5 text-gray-500 hover:text-gray-300 hover:border-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Vision Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 p-4">
        {filteredItems.map((item) => (
          <VisionCard 
            key={item.id} 
            item={item} 
            onDelete={onDeleteItem} 
            onEnlarge={onEnlargeItem}
          />
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20 text-gray-600 italic">
          No visions found in this category.
        </div>
      )}
    </div>
  );
};
