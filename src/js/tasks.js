import { saveTasks } from './local-storage-api.js';

let tasks = [];

export const getTasks = () => [...tasks];

export const addTask = (title, text) => {
  if (!title.trim()) return false;

  const newTask = {
    id: Date.now(),
    title: title.trim(),
    text: text.trim(),
  };

  tasks.push(newTask);
  saveTasks(tasks);
  return true;
};

export const deleteTask = id => {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks(tasks);
};

export const setTasks = newTasks => {
  tasks = newTasks || [];
};
