const STORAGE_KEY = 'todo.tasks';
const FILTER_KEY = 'todo.filter';

const taskInput = document.getElementById('taskInput');
const addForm = document.getElementById('addForm');
const taskList = document.getElementById('taskList');
const filters = document.getElementById('filters');
const empty = document.getElementById('empty');
const stats = document.getElementById('stats');
const clearCompleted = document.getElementById('clearCompleted');

let tasks = loadTasks();
let filter = localStorage.getItem(FILTER_KEY) || 'all';

function loadTasks() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask(text) {
  tasks.unshift({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    text,
    completed: false
  });
  saveTasks();
  render();
}

function toggleTask(id) {
  const task = tasks.find(t => t.id === id);
  if (!task) return;
  task.completed = !task.completed;
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

function clearDone() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  render();
}

function setFilter(next) {
  filter = next;
  localStorage.setItem(FILTER_KEY, filter);
  render();
}

function visibleTasks() {
  if (filter === 'active') return tasks.filter(t => !t.completed);
  if (filter === 'completed') return tasks.filter(t => t.completed);
  return tasks;
}

function render() {
  const list = visibleTasks();

  taskList.textContent = '';
  list.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');
    li.dataset.id = task.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'btn-delete';
    del.textContent = '×';
    del.setAttribute('aria-label', '删除');

    li.append(checkbox, span, del);
    taskList.append(li);
  });

  empty.classList.toggle('show', list.length === 0);

  const left = tasks.filter(t => !t.completed).length;
  stats.textContent = `${left} 项未完成`;

  const hasDone = tasks.some(t => t.completed);
  clearCompleted.disabled = !hasDone;

  filters.querySelectorAll('.filter').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
}

addForm.addEventListener('submit', e => {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  addTask(text);
  taskInput.value = '';
  taskInput.focus();
});

taskList.addEventListener('click', e => {
  const li = e.target.closest('.task-item');
  if (!li) return;
  if (e.target.classList.contains('btn-delete')) {
    deleteTask(li.dataset.id);
  } else if (e.target.matches('input[type="checkbox"], .task-text')) {
    toggleTask(li.dataset.id);
  }
});

filters.addEventListener('click', e => {
  const btn = e.target.closest('.filter');
  if (btn) setFilter(btn.dataset.filter);
});

clearCompleted.addEventListener('click', clearDone);

render();
