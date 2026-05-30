import { create } from "zustand";

interface CompareCollege {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;

  highestPackage: number;
  averagePackage: number;
}

interface CompareStore {
  colleges: CompareCollege[];

  addCollege: (
    college: CompareCollege
  ) => void;

  removeCollege: (
    id: number
  ) => void;

  clearCompare: () => void;
}

export const useCompareStore =
  create<CompareStore>((set) => ({
    colleges: [],

    addCollege: (college) =>
      set((state) => {
        if (
          state.colleges.find(
            (item) =>
              item.id === college.id
          )
        ) {
          return state;
        }

        if (
          state.colleges.length >= 3
        ) {
          return state;
        }

        return {
          colleges: [
            ...state.colleges,
            college,
          ],
        };
      }),

    removeCollege: (id) =>
      set((state) => ({
        colleges:
          state.colleges.filter(
            (college) =>
              college.id !== id
          ),
      })),

    clearCompare: () =>
      set({
        colleges: [],
      }),
  }));