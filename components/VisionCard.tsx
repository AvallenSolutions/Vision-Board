
import React from 'react';
import { VisionItem } from '../types';

interface VisionCardProps {
  item: VisionItem;
  onDelete: (id: string) => void;
  onEnlarge: (item: VisionItem) => void;
}

export const VisionCard: React.FC<VisionCardProps> = ({ item, onDelete, onEnlarge }) => {
  return (
    <div 
      onClick={() => onEnlarge(item)}
      className="group relative bg-gray-900/30 backdrop-blur-sm border border-white/5 rounded-[1.5rem] overflow-hidden hover:border-blue-500/40 transition-all duration-500 transform hover:-translate-y-2 cursor-zoom-in"
    >
      <div className="aspect-square w-full bg-gray-800/50 relative overflow-hidden">
        {item.type === 'image' ? (
          <img 
            src={item.content} 
            alt={item.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-8 text-center bg-gradient-to-br from-indigo-900/20 to-purple-900/20">
            <p className="text-xl font-medium text-gray-200 italic">"{item.content}"</p>
          </div>
        )}
        
        {/* Decorative Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onDelete(item.id);
            }}
            className="p-2 bg-black/40 hover:bg-red-500/80 text-white rounded-xl backdrop-blur-md transition-all border border-white/10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
          </button>
        </div>

        {/* Info Overlay */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 pointer-events-none">
           <div className="mb-2 flex justify-between items-center">
              <span className="text-[9px] uppercase tracking-[0.2em] text-blue-300 font-bold px-2 py-0.5 bg-blue-400/10 rounded-md border border-blue-400/20 backdrop-blur-sm">
                {item.category}
              </span>
              {item.targetDate && (
                <span className="text-[9px] text-gray-400 font-mono">
                  {new Date(item.targetDate).toLocaleDateString(undefined, { year: '2-digit', month: 'short' })}
                </span>
              )}
           </div>
           <h3 className="text-lg font-outfit font-bold text-white line-clamp-1 mb-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
             {item.title}
           </h3>
           <p className="text-xs text-gray-400 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
             {item.description}
           </p>
        </div>
      </div>
    </div>
  );
};
