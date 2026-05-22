export default function HistoryPanel({
    history,
    filteredHistory,
    search,
    setSearch,
    onSelect,
    onDelete,
}) {
    return (
        <>
            <input
                type="text"
                placeholder="Search history"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field"
            />

            {filteredHistory.length > 0 ? (
                <div className="history-list">
                    {filteredHistory.map(({ item, index }) => (
                        <div
                            key={`${index}-${item.url}-${item.method}`}
                            className="history-item history-item-clickable"
                            onClick={() => onSelect(item)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    onSelect(item);
                                }
                            }}
                            role="button"
                            tabIndex={0}
                        >
                            <strong className="history-method">
                                {item.method}
                            </strong>
                            <span className="history-url">{item.url}</span>
                            <button
                                type="button"
                                className="btn-history-delete"
                                aria-label="Delete history item"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onDelete(index);
                                }}
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="tab-hint">
                    {history.length === 0
                        ? 'No requests in history yet.'
                        : 'No history matches your search.'}
                </p>
            )}
        </>
    );
}
