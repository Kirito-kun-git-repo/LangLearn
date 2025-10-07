import { create } from 'zustand';

export const useAppStore = create((set) => ({
  currentPage: 'LangLearn',
  setCurrentPage: (page) => set({ currentPage: page }),
}));
