import { create } from "zustand";

export const useUiStore = create((set) => ({
  darkMode: true,
  chatOpen: false,
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  toggleChat: () => set((state) => ({ chatOpen: !state.chatOpen }))
}));
