// src/storage/jsonStorage.js
import { v4 as uuidv4 } from 'uuid';
const KEY = 'furniture_items_v1';

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
function save(arr) {
  localStorage.setItem(KEY, JSON.stringify(arr));
}

export function listAll() {
  return Promise.resolve(load());
}

export function getById(id) {
  const all = load();
  const item = all.find(x => String(x.id) === String(id));
  return Promise.resolve(item || null);
}

export function create(doc) {
  const all = load();
  const item = { id: uuidv4(), ...doc };
  all.push(item);
  save(all);
  return Promise.resolve(item);
}

export function update(id, update) {
  const all = load();
  const i = all.findIndex(x => String(x.id) === String(id));
  if (i >= 0) {
    all[i] = { ...all[i], ...update };
    save(all);
    return Promise.resolve(all[i]);
  }
  return Promise.reject(new Error('Not found'));
}

export function remove(id) {
  const all = load();
  const next = all.filter(x => String(x.id) !== String(id));
  save(next);
  return Promise.resolve();
}

export function exportToFile(filename='furniture.json') {
  const data = JSON.stringify(load(), null, 2);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function importFromFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const arr = JSON.parse(reader.result);
        if (Array.isArray(arr)) { save(arr); resolve(arr); }
        else reject(new Error('Invalid JSON (expected array).'));
      } catch (e) { reject(e); }
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}
