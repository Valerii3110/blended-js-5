const STORAGE_KEY = 'todo-tasks';
const THEME_KEY = 'todo-theme';

export const loadTasks = () => {
  const tasks = localStorage.getItem(STORAGE_KEY);
  return tasks ? JSON.parse(tasks) : [];
};

export const saveTasks = tasks => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const loadTheme = () => {
  return localStorage.getItem(THEME_KEY) || 'light';
};

export const saveTheme = theme => {
  localStorage.setItem(THEME_KEY, theme);
};
