
import React from 'react';
import { VisionItem } from '../types';

interface BoardActionsProps {
  items: VisionItem[];
  onImport: (items: VisionItem[]) => void;
}

export const BoardActions: React.FC<BoardActionsProps> = ({ items, onImport }) => {
  const exportAsJSON = () => {
    const dataStr = JSON.stringify(items, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `vision-board-2026-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedItems = JSON.parse(event.target?.result as string);
        if (Array.isArray(importedItems)) {
          onImport(importedItems);
        }
      } catch (err) {
        alert("Invalid vision board file.");
      }
    };
    reader.readAsText(file);
  };

  const downloadCollage = async () => {
    if (items.length === 0) return;

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Define grid for collage (simple square-ish layout)
    const cols = Math.ceil(Math.sqrt(items.length));
    const rows = Math.ceil(items.length / cols);
    const size = 600; // Size of each thumbnail in collage
    
    canvas.width = cols * size;
    canvas.height = rows * size;

    // Load and draw all images
    const promises = items.map((item, index) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => {
          const x = (index % cols) * size;
          const y = Math.floor(index / cols) * size;
          
          // Draw image
          ctx.drawImage(img, x, y, size, size);
          
          // Draw overlay title
          ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
          ctx.fillRect(x, y + size - 60, size, 60);
          ctx.fillStyle = 'white';
          ctx.font = 'bold 24px Outfit, sans-serif';
          ctx.fillText(item.title, x + 20, y + size - 25);
          
          resolve();
        };
        img.src = item.content;
      });
    });

    await Promise.all(promises);

    const link = document.createElement('a');
    link.download = `my-2026-vision-collage.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="flex items-center gap-3">
      <label className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:border-white/20 rounded-xl cursor-pointer transition-all text-xs font-bold text-gray-400 uppercase tracking-widest group">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-y-0.5 transition-transform"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
        <span>Import</span>
        <input type="file" accept=".json" onChange={handleImport} className="hidden" />
      </label>

      <button 
        onClick={exportAsJSON}
        className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 hover:border-white/20 rounded-xl transition-all text-xs font-bold text-gray-400 uppercase tracking-widest group"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-y-0.5 transition-transform"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
        <span>Backup</span>
      </button>

      <button 
        onClick={downloadCollage}
        className="flex items-center gap-2 px-5 py-2 bg-blue-600 hover:bg-blue-500 rounded-xl transition-all text-xs font-bold text-white uppercase tracking-widest shadow-lg shadow-blue-600/20 active:scale-95"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        <span>Collage</span>
      </button>
    </div>
  );
};
