import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserData {
  name: string;
  email: string;
}

interface AuthState {
  user: UserData | null;
  isLoggedIn: boolean;
  isAuthModalOpen: boolean;
  modalType: 'login' | 'signup';
  
  openAuthModal: (type: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  login: (userData: UserData) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      isAuthModalOpen: false,
      modalType: 'signup',

      openAuthModal: (type) => set({ isAuthModalOpen: true, modalType: type }),
      
      closeAuthModal: () => set({ isAuthModalOpen: false }),

      login: (userData) => set({ 
        user: userData, 
        isLoggedIn: true, 
        isAuthModalOpen: false 
      }),

      logout: () => set({ user: null, isLoggedIn: false }),
    }),
    {
      name: 'wonderchat-auth-storage',
      partialize: (state) => ({ user: state.user, isLoggedIn: state.isLoggedIn }), 
    }
  )
);