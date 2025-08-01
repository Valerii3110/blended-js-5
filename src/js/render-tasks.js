import { refs } from './refs.js';
import { getTasks, deleteTask } from './tasks.js';

export const renderTasks = tasks => {
  refs.taskList.innerHTML = '';

  tasks.forEach(task => {
    const taskItem = document.createElement('li');
    taskItem.className = 'task-item';
    taskItem.innerHTML = `
            <div class="task-content">
                <div class="task-title">${task.title}</div>
                ${task.text ? `<div class="task-text">${task.text}</div>` : ''}
            </div>
            <button class="delete-btn" data-id="${task.id}">Delete</button>
        `;

    refs.taskList.appendChild(taskItem);
  });

  // Add event listeners to delete buttons
  document.querySelectorAll('.delete-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const id = Number(e.target.dataset.id);
      deleteTask(id);
      renderTasks(getTasks());
    });
  });
};
