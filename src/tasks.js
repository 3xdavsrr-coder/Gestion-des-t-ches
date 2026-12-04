// Fichier : tasks.js | Auteur : [Votre nom]
// Logique pure (sans DOM) : utilisable dans le navigateur ET dans les tests Node.

function addTask(list, title) {
  const clean = String(title).trim();
  if (!clean) return list;
  const id = list.length ? Math.max(...list.map(t => t.id)) + 1 : 1;
  return [...list, { id, title: clean, done: false }];
}

function toggleTask(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: !t.done } : t));
}

function deleteTask(list, id) {
  return list.filter(t => t.id !== id);
}

function filterTasks(list, filter) {
  if (filter === 'active') return list.filter(t => !t.done);
  if (filter === 'done') return list.filter(t => t.done);
  return list;
}

function countRemaining(list) {
  return list.filter(t => !t.done).length;
}

if (typeof module !== 'undefined') {
  module.exports = { addTask, toggleTask, deleteTask, filterTasks, countRemaining };
}
