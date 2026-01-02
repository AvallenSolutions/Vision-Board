
import React, { useRef } from 'react';

interface IdentityManagerProps {
  profileImage: string | null;
  onImageChange: (image: string | null) => void;
}

export const IdentityManager: React.FC<IdentityManagerProps> = ({ profileImage, onImageChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div 
        onClick={() => fileInputRef.current?.click()}
        className="group relative w-16 h-16 md:w-20 md:h-20 rounded-2xl cursor-pointer overflow-hidden border-2 border-dashed border-gray-700 hover:border-blue-500 transition-all bg-gray-900"
      >
        {profileImage ? (
          <img src={profileImage} alt="Identity" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 group-hover:text-blue-400">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
        )}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M5 12h14"/></svg>
        </div>
      </div>
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
      <span className="text-[10px] uppercase tracking-tighter text-gray-500 mt-2">Identity Reference</span>
      {profileImage && (
        <button 
          onClick={() => onImageChange(null)}
          className="text-[9px] text-red-500 hover:text-red-400 mt-1 uppercase"
        >
          Clear
        </button>
      )}
    </div>
  );
};
