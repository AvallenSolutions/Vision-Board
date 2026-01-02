
export interface VisionItem {
  id: string;
  type: 'image' | 'text';
  content: string; // Base64 data
  title: string;
  description: string;
  category: GoalCategory;
  style: VisionStyle;
  targetDate?: string; // Date for achieving the milestone
  createdAt: number;
}

export enum GoalCategory {
  HEALTH = 'Health & Wellness',
  CAREER = 'Career & Wealth',
  RELATIONSHIPS = 'Love & Social',
  TRAVEL = 'Adventure & Travel',
  SPIRITUAL = 'Mind & Soul',
  SKILLS = 'Personal Growth',
  OTHER = 'General'
}

export enum VisionStyle {
  CINEMATIC = 'Cinematic Photo',
  MINIMALIST = 'Clean & Minimalist',
  DREAMY = 'Dreamy & Ethereal',
  FUTURISTIC = 'Futuristic High-Tech',
  WATERCOLOR = 'Artistic Watercolor',
  RENDER = '3D Digital Render'
}

export interface GenerationState {
  isGenerating: boolean;
  step: 'idle' | 'ideating' | 'visualizing' | 'refining';
  error?: string;
}
