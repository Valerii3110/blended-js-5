import { refs } from './js/refs.js';
import { addTask, getTasks, setTasks } from './js/tasks.js';
import { renderTasks } from './js/render-tasks.js';
import { loadTasks } from './js/local-storage-api.js';
import { initTheme } from './js/theme-switcher.js';

// Initialize the app
const initApp = () => {
  // Load saved tasks
  const savedTasks = loadTasks();
  setTasks(savedTasks);
  renderTasks(getTasks());

  // Initialize theme
  initTheme();

  // Form submission handler
  refs.taskForm.addEventListener('submit', e => {
    e.preventDefault();

    const title = refs.taskTitleInput.value;
    const text = refs.taskTextInput.value;

    if (addTask(title, text)) {
      renderTasks(getTasks());
      refs.taskForm.reset();
      refs.taskTitleInput.focus();
    }
  });
};

// Start the app
document.addEventListener('DOMContentLoaded', initApp);
