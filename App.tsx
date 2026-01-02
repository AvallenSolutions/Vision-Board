
import React, { useState, useEffect } from 'react';
import { VisionItem } from './types';
import { Board } from './components/Board';
import { ManifestForm } from './components/ManifestForm';
import { IdentityManager } from './components/IdentityManager';
import { EnlargeModal } from './components/EnlargeModal';
import { BoardActions } from './components/BoardActions';

const App: React.FC = () => {
  const [items, setItems] = useState<VisionItem[]>([]);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [enlargedItem, setEnlargedItem] = useState<VisionItem | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const savedItems = localStorage.getItem('vision_board_2026');
    const savedProfile = localStorage.getItem('vision_profile_identity');
    
    if (savedItems) {
      try { setItems(JSON.parse(savedItems)); } catch (e) { console.error("Error loading board:", e); }
    }
    if (savedProfile) {
      setProfileImage(savedProfile);
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem('vision_board_2026', JSON.stringify(items));
        if (profileImage) {
          localStorage.setItem('vision_profile_identity', profileImage);
        } else {
          localStorage.removeItem('vision_profile_identity');
        }
      } catch (e) {
        console.warn("LocalStorage quota exceeded or error occurred. Board may not persist across sessions.", e);
        // Note: For a production app, we would use IndexedDB here to handle large image blobs.
      }
    }
  }, [items, profileImage, isLoaded]);

  const handleAddVision = (newItem: VisionItem) => {
    setItems(prev => [newItem, ...prev]);
  };

  const handleUpdateItem = (id: string, updates: Partial<VisionItem>) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, ...updates } : item));
    if (enlargedItem?.id === id) {
      setEnlargedItem(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const handleImportBoard = (importedItems: VisionItem[]) => {
    if (window.confirm("This will replace your current board. Continue?")) {
      setItems(importedItems);
    }
  };

  const handleDeleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#030712] selection:bg-blue-500/30 font-inter overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/5 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/5 blur-[150px] rounded-full"></div>
      </div>

      <main className="relative z-10 flex flex-col min-h-screen">
        {/* Header Section */}
        <header className="pt-16 pb-12 px-6">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left flex-1">
              <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
                  <span className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.4em]">Target Year: 2026</span>
                </div>
                {items.length > 0 && (
                  <BoardActions items={items} onImport={handleImportBoard} />
                )}
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-outfit font-bold tracking-tight mb-4 text-white leading-tight">
                Vision<span className="text-blue-500">_</span>Board
              </h1>
              <p className="text-xl text-gray-500 max-w-xl font-light leading-relaxed">
                Step into your future. Organize your 2026 milestones and see yourself living the dream.
              </p>
            </div>
            
            <div className="flex flex-col items-center gap-2">
               <IdentityManager profileImage={profileImage} onImageChange={setProfileImage} />
            </div>
          </div>
        </header>

        {/* Board Display */}
        <section className="flex-1 max-w-[1600px] mx-auto w-full px-6 pt-4 pb-64">
          <Board 
            items={items} 
            onDeleteItem={handleDeleteItem} 
            onEnlargeItem={setEnlargedItem} 
          />
        </section>

        {/* Floating Controls */}
        <div className="fixed bottom-10 left-0 right-0 z-50">
          <ManifestForm onAddVision={handleAddVision} profileImage={profileImage} />
        </div>
      </main>

      {/* Enlarged Modal */}
      <EnlargeModal 
        item={enlargedItem} 
        onClose={() => setEnlargedItem(null)} 
        onUpdate={handleUpdateItem}
      />

      <footer className="fixed bottom-0 left-0 right-0 py-4 text-center pointer-events-none bg-gradient-to-t from-black/80 to-transparent">
         <p className="text-[9px] text-gray-800 uppercase tracking-[0.6em] font-medium">
            Personal Reality Architecture • Manifesting 2026
         </p>
      </footer>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .cursor-zoom-in {
          cursor: zoom-in;
        }
      `}</style>
    </div>
  );
};

export default App;
