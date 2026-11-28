export const API = {
  AUTH: {
    LOGIN: "/auth/login"
  },

  HOTELS: {
    LIST: "/hotels",
    CREATE: "/hotels",
    UPDATE: (id: number) => `/hotels/${id}`,
    DELETE: (id: number) => `/hotels/${id}`
  },

  DEVICES: {
    LIST: "/devices",
    ASSIGN: "/assign-tv"
  },

  COMMANDS: {
    SEND: "/commands"
  }
};