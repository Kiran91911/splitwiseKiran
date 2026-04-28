export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const ROUTES = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    ME: "/auth/me",
  },
  GROUPS: "/groups",
  GROUP_EXPENSES: (id) => `/groups/${id}/expenses`,
  GROUP_EXPENSE: (groupId, expenseId) => `/groups/${groupId}/expenses/${expenseId}`,
  GROUP_INVITE: (id) => `/groups/${id}/invite`,
};

export const STORAGE_KEYS = {
  TOKEN: "token",
};

export const TABS = {
  EXPENSES: "expenses",
  MEMBERS: "members",
  INVITE: "invite",
};

