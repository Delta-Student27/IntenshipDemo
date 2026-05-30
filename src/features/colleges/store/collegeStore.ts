import { create } from "zustand";

interface CollegeStore {
  selectedCollegeIds: number[];

  addCollege: (id: number) => void;

  removeCollege: (id: number) => void;

  clearSelection: () => void;
}

export const useCollegeStore =
  create<CollegeStore>((set) => ({
    selectedCollegeIds: [],

    addCollege: (id) =>
      set((state) => ({
        selectedCollegeIds: [
          ...state.selectedCollegeIds,
          id,
        ],
      })),

    removeCollege: (id) =>
      set((state) => ({
        selectedCollegeIds:
          state.selectedCollegeIds.filter(
            (collegeId) =>
              collegeId !== id
          ),
      })),

    clearSelection: () =>
      set({
        selectedCollegeIds: [],
      }),
  }));