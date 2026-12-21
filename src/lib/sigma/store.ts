import type { Action } from "./intent";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ChatMode = "sigma" | "abierto";
export type ThemeName = "dark" | "light";

export type Favorite = {
  id: string;
  kind: "tono" | "album" | "secuencia" | "nota";
  title: string;
  detail: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  actions?: Action[];
};

type SigmaState = {
  theme: ThemeName;
  mode: ChatMode;
  linked: boolean;
  volume: number;
  favorites: Favorite[];
  messages: ChatMessage[];
  setTheme: (theme: ThemeName) => void;
  setMode: (mode: ChatMode) => void;
  setLinked: (linked: boolean) => void;
  setVolume: (volume: number) => void;
  addFavorite: (favorite: Omit<Favorite, "id">) => void;
  removeFavorite: (id: string) => void;
  pushMessage: (message: ChatMessage) => void;
  clearMessages: () => void;
};

export const useSigma = create<SigmaState>()(
  persist(
    (set, get) => ({
      theme: "dark",
      mode: "sigma",
      linked: false,
      volume: 0.35,
      favorites: [],
      messages: [],
      setTheme: (theme) => set({ theme }),
      setMode: (mode) => set({ mode }),
      setLinked: (linked) => set({ linked }),
      setVolume: (volume) => set({ volume }),
      addFavorite: (favorite) => {
        const exists = get().favorites.some(
          (item) => item.kind === favorite.kind && item.title === favorite.title,
        );
        if (exists) return;
        set({
          favorites: [{ ...favorite, id: crypto.randomUUID() }, ...get().favorites].slice(0, 40),
        });
      },
      removeFavorite: (id) => set({ favorites: get().favorites.filter((item) => item.id !== id) }),
      pushMessage: (message) => set({ messages: [...get().messages, message].slice(-40) }),
      clearMessages: () => set({ messages: [] }),
    }),
    {
      name: "sigma-13",
      skipHydration: true,
      partialize: (state) => ({
        theme: state.theme,
        mode: state.mode,
        linked: state.linked,
        volume: state.volume,
        favorites: state.favorites,
        messages: state.messages,
      }),
    },
  ),
);
