import { refs } from './refs';
import { loadTheme, saveTheme } from './local-storage-api.js';

export const initTheme = () => {
  const currentTheme = loadTheme();
  if (currentTheme === 'dark') {
    refs.body.classList.add('dark');
  }

  refs.themeToggle.addEventListener('click', () => {
    refs.body.classList.toggle('dark');
    const theme = refs.body.classList.contains('dark') ? 'dark' : 'light';
    saveTheme(theme);
  });
};
