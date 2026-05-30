import { create } from "zustand";

interface SearchStore {
  searchTerm: string;

  history: string[];

  setSearchTerm: (term: string) => void;

  addToHistory: (term: string) => void;

  clearHistory: () => void;
}

export const useSearchStore =
  create<SearchStore>((set) => ({
    searchTerm: "",

    history: [],

    setSearchTerm: (term) =>
      set({
        searchTerm: term,
      }),

    addToHistory: (term) =>
      set((state) => ({
        history: [
          term,
          ...state.history.filter(
            (item) => item !== term
          ),
        ].slice(0, 5),
      })),

    clearHistory: () =>
      set({
        history: [],
      }),
  }));