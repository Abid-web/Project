import { createContext, useState, useEffect, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Auth state
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('productivit_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [isFirstLogin, setIsFirstLogin] = useState(() => {
    const saved = localStorage.getItem('productivit_first_login');
    return saved ? JSON.parse(saved) : true;
  });

  // Tasks state
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('productivit_tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Persist Auth
  useEffect(() => {
    if (user) {
      localStorage.setItem('productivit_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('productivit_user');
    }
  }, [user]);

  // Persist First Login
  useEffect(() => {
    localStorage.setItem('productivit_first_login', JSON.stringify(isFirstLogin));
  }, [isFirstLogin]);

  // Persist Tasks
  useEffect(() => {
    localStorage.setItem('productivit_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const completeOnboarding = () => {
    setIsFirstLogin(false);
  };

  const addTask = (task) => {
    setTasks([{ ...task, id: Date.now().toString(), createdAt: new Date().toISOString() }, ...tasks]);
  };

  const updateTask = (id, updates) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const value = {
    user,
    login,
    logout,
    isFirstLogin,
    completeOnboarding,
    tasks,
    addTask,
    updateTask,
    deleteTask,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
