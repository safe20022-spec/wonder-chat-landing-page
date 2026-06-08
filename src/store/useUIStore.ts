import { create } from 'zustand';

interface UIState {
  isDemoModalOpen: boolean;
  demoVideoUrl: string;
  isMobileMenuOpen: boolean;
  
  // Actions
  openDemoModal: (videoUrl?: string) => void;
  closeDemoModal: () => void;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void; 
}

export const useUIStore = create<UIState>((set) => ({
  isDemoModalOpen: false,
  demoVideoUrl: 'https://www.youtube.com/embed/UIZAiXYceBI', 
  isMobileMenuOpen: false,

  openDemoModal: (videoUrl) => set((state) => ({ 
    isDemoModalOpen: true, 
    demoVideoUrl: videoUrl || state.demoVideoUrl 
  })),
  
  closeDemoModal: () => set({ isDemoModalOpen: false }),

  toggleMobileMenu: () => set((state) => ({ 
    isMobileMenuOpen: !state.isMobileMenuOpen 
  })),
  
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
}));