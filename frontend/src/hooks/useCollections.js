import { useState, useEffect } from 'react';

import {
    fetchCollections,
    saveCollection,
    deleteCollection as removeCollectionApi,
} from '../services/collectionApi';

export function useCollections() {
    const [collections, setCollections] = useState([]);
    const [newCollectionName, setNewCollectionName] = useState('');

    useEffect(() => {
        let cancelled = false;

        const loadData = async () => {
            try {
                const data = await fetchCollections();
                if (!cancelled) {
                    setCollections(data);
                }
            } catch (err) {
                console.log('Failed loading collections', err);
            }
        };

        loadData();

        return () => {
            cancelled = true;
        };
    }, []);

    const createCollection = async () => {
        const name = newCollectionName.trim();

        if (!name || collections.some((col) => col.name === name)) {
            return;
        }

        const newCollection = {
            name,
            requests: [],
        };

        try {
            await saveCollection(newCollection);

            setCollections([...collections, newCollection]);

            setNewCollectionName('');
        } catch (err) {
            console.log('Create failed', err);
        }
    };

    const deleteCollection = async (index) => {
        try {
            await removeCollectionApi(index);

            setCollections(collections.filter((_, i) => i !== index));
        } catch (err) {
            console.log('Delete failed', err);
        }
    };

    const saveToCollection = (collectionIndex, request) => {
        const updated = collections.map((col, i) =>
            i === collectionIndex
                ? {
                      ...col,
                      requests: [...col.requests, request],
                  }
                : col,
        );

        setCollections(updated);

        // backend sync later
    };

    const deleteCollectionRequest = (collectionIndex, requestIndex) => {
        const updated = collections.map((col, i) =>
            i === collectionIndex
                ? {
                      ...col,

                      requests: col.requests.filter(
                          (_, ri) => ri !== requestIndex,
                      ),
                  }
                : col,
        );

        setCollections(updated);

        // backend sync later
    };

    return {
        collections,
        newCollectionName,
        setNewCollectionName,
        createCollection,
        deleteCollection,
        saveToCollection,
        deleteCollectionRequest,
    };
}
