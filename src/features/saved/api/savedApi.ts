import api from "../../../services/axios";

export const savedApi = {
  getSavedColleges: async () => {
    const response =
      await api.get("/saved/colleges");

    return response.data;
  },

  getSavedComparisons:
    async () => {
      const response =
        await api.get(
          "/saved/comparisons"
        );

      return response.data;
    },
};