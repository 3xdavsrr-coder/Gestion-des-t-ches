// Fichier : app.js | Auteur : [Votre nom]
// Interface : affichage + événements. Données gardées dans le navigateur (localStorage).

const STORAGE_KEY = 'gestion-taches';
let tasks = [];
let currentFilter = 'all';

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const listEl = document.getElementById('task-list');
const counterEl = document.getElementById('counter');

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

async function load() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    tasks = JSON.parse(saved);
  } else {
    try {
      const res = await fetch('../data/tasks.json');
      tasks = await res.json();
    } catch (e) {
      tasks = [];
    }
  }
  render();
}

function render() {
  listEl.innerHTML = '';
  filterTasks(tasks, currentFilter).forEach(t => {
    const li = document.createElement('li');
    if (t.done) li.classList.add('done');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = t.done;
    checkbox.addEventListener('change', () => {
      tasks = toggleTask(tasks, t.id);
      save(); render();
    });

    const span = document.createElement('span');
    span.textContent = t.title;

    const del = document.createElement('button');
    del.textContent = 'Supprimer';
    del.className = 'delete';
    del.addEventListener('click', () => {
      tasks = deleteTask(tasks, t.id);
      save(); render();
    });

    li.append(checkbox, span, del);
    listEl.appendChild(li);
  });
  const n = countRemaining(tasks);
  counterEl.textContent = n + (n > 1 ? ' tâches restantes' : ' tâche restante');
}

form.addEventListener('submit', e => {
  e.preventDefault();
  tasks = addTask(tasks, input.value);
  input.value = '';
  save(); render();
});

document.querySelectorAll('.filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

load();
