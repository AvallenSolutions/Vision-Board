
import React, { useState, useEffect } from 'react';
import { VisionItem } from '../types';

interface EnlargeModalProps {
  item: VisionItem | null;
  onClose: () => void;
  onUpdate: (id: string, updates: Partial<VisionItem>) => void;
}

export const EnlargeModal: React.FC<EnlargeModalProps> = ({ item, onClose, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState('');
  const [editedDescription, setEditedDescription] = useState('');
  const [editedDate, setEditedDate] = useState('');

  useEffect(() => {
    if (item) {
      setEditedTitle(item.title);
      setEditedDescription(item.description);
      setEditedDate(item.targetDate || '');
      setIsEditing(false);
    }
  }, [item]);

  if (!item) return null;

  const handleSave = () => {
    onUpdate(item.id, {
      title: editedTitle,
      description: editedDescription,
      targetDate: editedDate
    });
    setIsEditing(false);
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl" />
      
      <div 
        className="relative max-w-6xl w-full bg-gray-900/50 border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row items-stretch animate-in zoom-in-95 duration-300 min-h-[500px]"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-md transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>

        <div className="md:w-3/5 aspect-square md:aspect-auto bg-black flex items-center justify-center">
          <img 
            src={item.content} 
            alt={item.title} 
            className="w-full h-full object-contain"
          />
        </div>

        <div className="md:w-2/5 p-8 md:p-12 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <span className="text-[10px] uppercase tracking-[0.2em] text-blue-400 font-bold px-3 py-1 bg-blue-400/10 rounded-full border border-blue-400/20">
              {item.category}
            </span>
            {!isEditing && (
              <button 
                onClick={() => setIsEditing(true)}
                className="text-gray-500 hover:text-white transition-colors p-1"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              </button>
            )}
          </div>

          <div className="flex-1 space-y-6">
            {isEditing ? (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">Title</label>
                  <input 
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">Manifestation Date</label>
                  <input 
                    type="date"
                    value={editedDate}
                    onChange={(e) => setEditedDate(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-blue-500/50"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">Description</label>
                  <textarea 
                    value={editedDescription}
                    onChange={(e) => setEditedDescription(e.target.value)}
                    rows={4}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white focus:outline-none focus:border-blue-500/50 resize-none"
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <button 
                    onClick={handleSave}
                    className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition-all"
                  >
                    Save Changes
                  </button>
                  <button 
                    onClick={() => setIsEditing(false)}
                    className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold transition-all border border-white/5"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="animate-in fade-in duration-200">
                <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-2 leading-tight">
                  {item.title}
                </h2>
                {item.targetDate && (
                  <p className="text-blue-400 text-sm font-bold uppercase tracking-widest mb-4">
                    Target: {new Date(item.targetDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                  </p>
                )}
                <p className="text-lg text-gray-400 font-light leading-relaxed italic">
                  "{item.description}"
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 pt-8 border-t border-white/5">
             <p className="text-xs text-gray-600 uppercase tracking-widest">
               Visualized on {new Date(item.createdAt).toLocaleDateString()}
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};
