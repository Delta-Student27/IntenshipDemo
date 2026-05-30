import { colleges } from "../../../data/colleges";

import type {
  College,
  CollegesResponse,
} from "../types/college.types";

export const collegesApi = {
  getColleges: async (
    page = 1,
    search = ""
  ): Promise<CollegesResponse> => {
    const filtered =
      colleges.filter((college) =>
        college.name
          .toLowerCase()
          .includes(search.toLowerCase())
      );

    return {
      data: filtered,
      total: filtered.length,
      page,
      totalPages: 1,
    };
  },

  getCollegeById: async (
    id: string
  ): Promise<College> => {
    const college =
      colleges.find(
        (c) => c.id === Number(id)
      );

    if (!college) {
      throw new Error(
        "College not found"
      );
    }

    return college;
  },
};