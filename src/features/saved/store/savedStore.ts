import { create } from "zustand";

interface SavedCollege {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;
  image: string;
}

interface SavedComparison {
  id: string;
  colleges: string[];
}

interface SavedStore {
  savedColleges: SavedCollege[];

  savedComparisons: SavedComparison[];

  saveCollege: (
    college: SavedCollege
  ) => void;

  removeCollege: (
    id: number
  ) => void;

  saveComparison: (
    comparison: SavedComparison
  ) => void;

  removeComparison: (
    id: string
  ) => void;
}

export const useSavedStore =
  create<SavedStore>((set) => ({
    savedColleges: [],

    savedComparisons: [],

    saveCollege: (college) =>
      set((state) => {
        const exists =
          state.savedColleges.some(
            (item) =>
              item.id === college.id
          );

        if (exists) {
          return state;
        }

        return {
          savedColleges: [
            ...state.savedColleges,
            college,
          ],
        };
      }),

    removeCollege: (id) =>
      set((state) => ({
        savedColleges:
          state.savedColleges.filter(
            (college) =>
              college.id !== id
          ),
      })),

    saveComparison: (
      comparison
    ) =>
      set((state) => ({
        savedComparisons: [
          ...state.savedComparisons,
          comparison,
        ],
      })),

    removeComparison: (id) =>
      set((state) => ({
        savedComparisons:
          state.savedComparisons.filter(
            (item) =>
              item.id !== id
          ),
      })),
  }));