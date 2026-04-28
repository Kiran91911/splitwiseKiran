import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { apiFetch } from "./lib/api.js";
import { ROUTES, STORAGE_KEYS } from "./lib/constants.js";

const AppContext = createContext(undefined);

function useSafeAsync() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (fn, options = {}) => {
    const { silent = false } = options;
    if (!silent) setLoading(true);
    setError(null);
    try {
      return await fn();
    } catch (err) {
      setError(err.message || "Something went wrong");
      throw err;
    } finally {
      if (!silent) setLoading(false);
    }
  }, []);

  return { loading, error, setError, execute };
}

export function AppProvider({ children }) {
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEYS.TOKEN));
  const [authLoading, setAuthLoading] = useState(true);

  const { loading, error, setError, execute } = useSafeAsync();

  // Check auth on mount
  useEffect(() => {
    async function checkAuth() {
      const savedToken = localStorage.getItem(STORAGE_KEYS.TOKEN);
      if (savedToken) {
        try {
          const data = await apiFetch(ROUTES.AUTH.ME, {
            headers: { Authorization: `Bearer ${savedToken}` },
          });
          setUser(data);
          setToken(savedToken);
        } catch {
          localStorage.removeItem(STORAGE_KEYS.TOKEN);
        }
      }
      setAuthLoading(false);
    }
    checkAuth();
  }, []);

  // Fetch groups when token changes
  useEffect(() => {
    if (token) fetchGroups();
  }, [token]);

  const fetchGroups = useCallback(async () => {
    const data = await execute(() => apiFetch(ROUTES.GROUPS));
    if (data) {
      setGroups(data);
      // Keep selectedGroup in sync with fresh data so edits appear immediately
      setSelectedGroup((prev) => {
        if (!prev) return null;
        const updated = data.find((g) => g._id === prev._id || g.id === prev.id);
        return updated || null;
      });
    }
  }, [execute]);

  // Auth actions
  const login = useCallback(
    async (email, password) => {
      const data = await execute(() =>
        apiFetch(ROUTES.AUTH.LOGIN, {
          method: "POST",
          requiresAuth: false,
          body: { email, password },
        })
      );
      localStorage.setItem(STORAGE_KEYS.TOKEN, data.token);
      setToken(data.token);
      setUser(data.user);
      setError(null);
      return data;
    },
    [execute, setError]
  );

  const register = useCallback(
    async (username, email, password) => {
      const data = await execute(() =>
        apiFetch(ROUTES.AUTH.REGISTER, {
          method: "POST",
          requiresAuth: false,
          body: { username, email, password },
        })
      );
      localStorage.setItem(STORAGE_KEYS.TOKEN, data.token);
      setToken(data.token);
      setUser(data.user);
      setError(null);
      return data;
    },
    [execute, setError]
  );

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    setToken(null);
    setUser(null);
    setGroups([]);
    setSelectedGroup(null);
    setError(null);
  }, [setError]);

  // Group actions
  const createGroup = useCallback(
    async (name, yourName, yourEmail) => {
      const data = await execute(() =>
        apiFetch(ROUTES.GROUPS, { method: "POST", body: { name, yourName, yourEmail } })
      );
      setGroups((prev) => [...prev, data]);
      setSelectedGroup(data);
      return data;
    },
    [execute]
  );

  const deleteGroup = useCallback(
    async (groupId) => {
      await execute(() =>
        apiFetch(`${ROUTES.GROUPS}/${groupId}`, { method: "DELETE" })
      );
      setGroups((prev) => prev.filter((g) => g._id !== groupId && g.id !== groupId));
      if (selectedGroup?._id === groupId || selectedGroup?.id === groupId) {
        setSelectedGroup(null);
      }
    },
    [execute, selectedGroup]
  );

  // Expense actions
  const addExpense = useCallback(
    async (groupId, description, amount, paidBy, splitWith) => {
      const data = await execute(() =>
        apiFetch(ROUTES.GROUP_EXPENSES(groupId), {
          method: "POST",
          body: { description, amount, paidBy, splitWith },
        })
      );
      await fetchGroups();
      return data;
    },
    [execute, fetchGroups]
  );

  const updateExpense = useCallback(
    async (groupId, expenseId, description, amount, paidBy) => {
      const data = await execute(() =>
        apiFetch(ROUTES.GROUP_EXPENSE(groupId, expenseId), {
          method: "PUT",
          body: { description, amount, paidBy },
        })
      );
      await fetchGroups();
      return data;
    },
    [execute, fetchGroups]
  );

  const deleteExpense = useCallback(
    async (groupId, expenseId) => {
      await execute(() =>
        apiFetch(ROUTES.GROUP_EXPENSE(groupId, expenseId), { method: "DELETE" })
      );
      await fetchGroups();
    },
    [execute, fetchGroups]
  );

  // Invite
  const inviteMember = useCallback(
    async (groupId, email, name, fromEmail) => {
      const data = await execute(() =>
        apiFetch(ROUTES.GROUP_INVITE(groupId), {
          method: "POST",
          body: { email, name, fromEmail },
        })
      );
      await fetchGroups();
      return data;
    },
    [execute, fetchGroups]
  );

  const value = {
    groups,
    selectedGroup,
    setSelectedGroup,
    loading,
    error,
    user,
    token,
    authLoading,
    login,
    register,
    logout,
    createGroup,
    addExpense,
    updateExpense,
    deleteExpense,
    inviteMember,
    deleteGroup,
    refreshGroups: fetchGroups,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}

