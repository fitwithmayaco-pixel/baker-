/**
 * IndexedDB helper for persisting large binary/Base64 files (such as PDFs)
 * without hitting the strict 5MB quota of browser localStorage.
 */

const DB_NAME = 'SweetOvenStudioDB';
const DB_VERSION = 1;

function openDB() {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      resolve(null);
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains('recipes')) {
        db.createObjectStore('recipes', { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => {
      console.warn('IndexedDB open error:', request.error);
      resolve(null);
    };
  });
}

/**
 * Save array of recipes to IndexedDB.
 */
export async function saveRecipesToIDB(recipes) {
  try {
    const db = await openDB();
    if (!db) return false;

    return new Promise((resolve) => {
      const tx = db.transaction('recipes', 'readwrite');
      const store = tx.objectStore('recipes');
      store.clear();

      for (const recipe of recipes) {
        store.put(recipe);
      }

      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch (err) {
    console.warn('saveRecipesToIDB error:', err);
    return false;
  }
}

/**
 * Load recipes from IndexedDB.
 */
export async function loadRecipesFromIDB() {
  try {
    const db = await openDB();
    if (!db) return [];

    return new Promise((resolve) => {
      const tx = db.transaction('recipes', 'readonly');
      const store = tx.objectStore('recipes');
      const req = store.getAll();

      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  } catch (err) {
    console.warn('loadRecipesFromIDB error:', err);
    return [];
  }
}
