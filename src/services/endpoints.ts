export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    SIGNUP: "/auth/signup",
    PROFILE: "/auth/profile",
  },

  COLLEGES: {
    GET_ALL: "/colleges",
    GET_BY_ID: (id: string) =>
      `/colleges/${id}`,
  },

  COMPARE: {
    SAVE: "/compare/save",
    GET_ALL: "/compare",
  },

  SAVED: {
    COLLEGES: "/saved/colleges",
    COMPARISONS:
      "/saved/comparisons",
  },
};