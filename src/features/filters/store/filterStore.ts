import { create } from "zustand";

interface FilterState {
  maxFees: number;
  rating: number;
  location: string;
  course: string;

  setMaxFees: (value: number) => void;
  setRating: (value: number) => void;
  setLocation: (value: string) => void;
  setCourse: (value: string) => void;

  resetFilters: () => void;
}

export const useFilterStore =
  create<FilterState>((set) => ({
    maxFees: 1000000,
    rating: 0,
    location: "",
    course: "",

    setMaxFees: (value) =>
      set({ maxFees: value }),

    setRating: (value) =>
      set({ rating: value }),

    setLocation: (value) =>
      set({ location: value }),

    setCourse: (value) =>
      set({ course: value }),

    resetFilters: () =>
      set({
        maxFees: 1000000,
        rating: 0,
        location: "",
        course: "",
      }),
  }));