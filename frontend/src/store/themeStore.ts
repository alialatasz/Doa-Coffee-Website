'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Theme = 'dark' | 'light';

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'dark',

      setTheme: (theme: Theme) => {
        if (typeof document !== 'undefined') {
          const root = document.documentElement;
          if (theme === 'light') {
            root.classList.remove('dark');
            root.classList.add('light');
          } else {
            root.classList.remove('light');
            root.classList.add('dark');
          }
        }
        set({ theme });
      },

      toggleTheme: () => {
        const current = get().theme;
        const next: Theme = current === 'dark' ? 'light' : 'dark';
        get().setTheme(next);
      }
    }),
    {
      name: 'doa-coffee-theme',
      storage: createJSONStorage(() => (typeof window !== 'undefined' ? localStorage : null as any)),
      onRehydrateStorage: () => (state) => {
        if (state && typeof document !== 'undefined') {
          const root = document.documentElement;
          if (state.theme === 'light') {
            root.classList.remove('dark');
            root.classList.add('light');
          } else {
            root.classList.remove('light');
            root.classList.add('dark');
          }
        }
      }
    }
  )
);
