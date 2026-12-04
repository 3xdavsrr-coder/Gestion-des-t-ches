// Fichier : tasks.test.js | Auteur : [Votre nom]
// Lancer avec : node --test
const test = require('node:test');
const assert = require('node:assert');
const { addTask, toggleTask, deleteTask, filterTasks, countRemaining } = require('../src/tasks.js');

test('addTask ajoute une tâche', () => {
  const r = addTask([], 'Acheter du pain');
  assert.strictEqual(r.length, 1);
  assert.strictEqual(r[0].title, 'Acheter du pain');
  assert.strictEqual(r[0].done, false);
});

test('addTask ignore un titre vide', () => {
  assert.strictEqual(addTask([], '   ').length, 0);
});

test("toggleTask change l'état", () => {
  const r = toggleTask([{ id: 1, title: 'A', done: false }], 1);
  assert.strictEqual(r[0].done, true);
});

test('deleteTask supprime la tâche', () => {
  const r = deleteTask([{ id: 1, title: 'A', done: false }], 1);
  assert.strictEqual(r.length, 0);
});

test('filterTasks filtre correctement', () => {
  const l = [{ id: 1, title: 'A', done: true }, { id: 2, title: 'B', done: false }];
  assert.strictEqual(filterTasks(l, 'done').length, 1);
  assert.strictEqual(filterTasks(l, 'active').length, 1);
  assert.strictEqual(filterTasks(l, 'all').length, 2);
});

test('countRemaining compte les tâches non terminées', () => {
  const l = [{ id: 1, title: 'A', done: true }, { id: 2, title: 'B', done: false }];
  assert.strictEqual(countRemaining(l), 1);
});
