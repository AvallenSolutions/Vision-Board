
import React, { useState } from 'react';
import { GoalCategory, GenerationState, VisionStyle } from '../types';
import { refineVisionPrompt, generateVisionImage } from '../services/geminiService';

interface ManifestFormProps {
  onAddVision: (vision: any) => void;
  profileImage: string | null;
}

export const ManifestForm: React.FC<ManifestFormProps> = ({ onAddVision, profileImage }) => {
  const [input, setInput] = useState('');
  const [targetDate, setTargetDate] = useState('2026-01-01');
  const [isMinimized, setIsMinimized] = useState(false);
  const [category, setCategory] = useState<GoalCategory>(GoalCategory.SKILLS);
  const [style, setStyle] = useState<VisionStyle>(VisionStyle.CINEMATIC);
  const [genState, setGenState] = useState<GenerationState>({
    isGenerating: false,
    step: 'idle'
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || genState.isGenerating) return;

    setGenState({ isGenerating: true, step: 'ideating' });

    try {
      const refined = await refineVisionPrompt(input, style);
      setGenState({ isGenerating: true, step: 'visualizing' });

      const imageUrl = await generateVisionImage(refined.prompt, profileImage || undefined);
      
      onAddVision({
        id: crypto.randomUUID(),
        type: 'image',
        content: imageUrl,
        title: refined.title,
        description: refined.description,
        category,
        style,
        targetDate,
        createdAt: Date.now()
      });

      setInput('');
      setGenState({ isGenerating: false, step: 'idle' });
    } catch (err: any) {
      console.error(err);
      setGenState({ isGenerating: false, step: 'idle', error: "Temporal sync failed. Try again." });
    }
  };

  const getStepLabel = () => {
    switch(genState.step) {
      case 'ideating': return 'Consulting the Future...';
      case 'visualizing': return 'Manifesting...';
      default: return 'Manifest';
    }
  };

  if (isMinimized) {
    return (
      <div className="flex justify-center">
        <button 
          onClick={() => setIsMinimized(false)}
          className="group flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-bold shadow-2xl hover:scale-105 transition-all active:scale-95"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          <span>New Vision</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 animate-in slide-in-from-bottom-5 duration-500">
      <div className="bg-gray-900/80 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] p-6 shadow-2xl overflow-hidden relative group">
        
        {/* Minimize Button */}
        <button 
          onClick={() => setIsMinimized(true)}
          className="absolute top-4 right-6 p-2 text-gray-500 hover:text-white transition-colors"
          title="Minimize Form"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
        </button>

        {genState.isGenerating && (
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 animate-[shimmer_2s_infinite]"></div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-5">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-3 px-1">Describe your 2026 self</label>
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ex: Living in a loft in Tokyo, working on sustainable energy..."
                className="w-full bg-black/40 border border-white/5 rounded-2xl px-6 py-4 text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all placeholder:text-gray-700 text-lg"
                disabled={genState.isGenerating}
              />
            </div>
            
            <div className="lg:col-span-2">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-3 px-1">Target Date</label>
              <input 
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500/40 cursor-pointer"
                disabled={genState.isGenerating}
              />
            </div>

            <div className="lg:col-span-2">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-3 px-1">Pillar</label>
              <select 
                value={category}
                onChange={(e) => setCategory(e.target.value as GoalCategory)}
                className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500/40 appearance-none cursor-pointer"
                disabled={genState.isGenerating}
              >
                {Object.values(GoalCategory).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-3 px-1">Aesthetic</label>
              <select 
                value={style}
                onChange={(e) => setStyle(e.target.value as VisionStyle)}
                className="w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-gray-100 focus:outline-none focus:ring-1 focus:ring-blue-500/40 appearance-none cursor-pointer"
                disabled={genState.isGenerating}
              >
                {Object.values(VisionStyle).map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
            <div className="flex-1">
              {genState.error && <p className="text-sm text-red-400 font-medium">{genState.error}</p>}
              {genState.isGenerating && (
                 <div className="flex items-center gap-4">
                    <div className="flex gap-1.5">
                       <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                       <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                       <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                    </div>
                    <span className="text-sm font-medium text-blue-400 animate-pulse tracking-wide">{getStepLabel()}</span>
                 </div>
              )}
            </div>
            
            <button
              type="submit"
              disabled={genState.isGenerating || !input.trim()}
              className={`px-10 py-4 rounded-2xl font-bold transition-all flex items-center gap-3 relative overflow-hidden group ${
                genState.isGenerating 
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                : 'bg-white text-black hover:bg-blue-50 active:scale-95 shadow-xl hover:shadow-white/10'
              }`}
            >
              <span className="relative z-10">{genState.isGenerating ? 'Synthesizing...' : 'Manifest'}</span>
              {!genState.isGenerating && (
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
