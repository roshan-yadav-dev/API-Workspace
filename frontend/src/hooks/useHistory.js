import { useState, useEffect } from 'react';
import { HISTORY_LIMIT } from '../constants/storageKeys';
import { loadHistory, saveHistory as persistHistory } from '../services/storageService';
import { filterHistory } from '../utils/filterHistory';

export function useHistory() {
    const [history, setHistory] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        setHistory(loadHistory());
    }, []);

    const saveHistory = (entry) => {
        const updated = [entry, ...history].slice(0, HISTORY_LIMIT);
        setHistory(updated);
        persistHistory(updated);
    };

    const deleteHistory = (index) => {
        const updated = history.filter((_, i) => i !== index);
        setHistory(updated);
        persistHistory(updated);
    };

    const filteredHistory = filterHistory(history, search);

    return {
        history,
        search,
        setSearch,
        filteredHistory,
        saveHistory,
        deleteHistory,
    };
}
