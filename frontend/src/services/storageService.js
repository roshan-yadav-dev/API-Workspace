import {
    COLLECTIONS_KEY,
    HISTORY_KEY,
} from '../constants/storageKeys';

export function loadHistory() {
    const saved = localStorage.getItem(HISTORY_KEY);
    return saved ? JSON.parse(saved) : [];
}

export function saveHistory(items) {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
}

export function loadCollections() {
    const saved = localStorage.getItem(COLLECTIONS_KEY);
    return saved ? JSON.parse(saved) : [];
}

export function saveCollections(items) {
    localStorage.setItem(COLLECTIONS_KEY, JSON.stringify(items));
}
