const BASE_URL = 'http://127.0.0.1:8000';

export async function fetchCollections() {
    const res = await fetch(`${BASE_URL}/collections/`);

    return res.json();
}

export async function saveCollection(collection) {
    await fetch(`${BASE_URL}/collections/`, {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json',
        },

        body: JSON.stringify(collection),
    });
}

export async function deleteCollection(index) {
    await fetch(`${BASE_URL}/collections/${index}`, {
        method: 'DELETE',
    });
}
