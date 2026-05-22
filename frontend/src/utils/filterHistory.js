export function filterHistory(history, search) {
    const query = search.toLowerCase().trim();

    if (!query) {
        return history.map((item, index) => ({ item, index }));
    }

    return history
        .map((item, index) => ({ item, index }))
        .filter(
            ({ item }) =>
                item.url.toLowerCase().includes(query) ||
                item.method.toLowerCase().includes(query)
        );
}
