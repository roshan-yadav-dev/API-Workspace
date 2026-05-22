export default function CollectionPanel({
    collections,
    newCollectionName,
    setNewCollectionName,
    onCreate,
    onDeleteCollection,
    onSaveCurrent,
    onLoadRequest,
    onDeleteRequest,
}) {
    return (
        <div className="collections-block">
            <h2 className="history-title">Collections</h2>
            <div className="collections-create">
                <input
                    type="text"
                    placeholder="New collection name"
                    value={newCollectionName}
                    onChange={(e) => setNewCollectionName(e.target.value)}
                    className="input-field"
                />
                <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={onCreate}
                >
                    Create
                </button>
            </div>

            {collections.length === 0 ? (
                <p className="tab-hint">
                    Create folders like Auth APIs, User APIs, or Testing APIs.
                </p>
            ) : (
                collections.map((col, colIndex) => (
                    <div key={col.name} className="collection-card">
                        <div className="collection-header">
                            <strong>{col.name}</strong>
                            <div className="collection-actions">
                                <button
                                    type="button"
                                    className="btn btn-secondary btn-sm"
                                    onClick={() => onSaveCurrent(colIndex)}
                                >
                                    Save current
                                </button>
                                <button
                                    type="button"
                                    className="btn-history-delete"
                                    aria-label="Delete collection"
                                    onClick={() =>
                                        onDeleteCollection(colIndex)
                                    }
                                >
                                    ×
                                </button>
                            </div>
                        </div>
                        {col.requests.length === 0 ? (
                            <p className="tab-hint">No saved requests.</p>
                        ) : (
                            col.requests.map((req, reqIndex) => (
                                <div
                                    key={reqIndex}
                                    className="history-item history-item-clickable"
                                    onClick={() =>
                                        onLoadRequest(colIndex, reqIndex)
                                    }
                                    role="button"
                                    tabIndex={0}
                                >
                                    <strong className="history-method">
                                        {req.method}
                                    </strong>
                                    <span className="history-url">
                                        {req.url}
                                    </span>
                                    <button
                                        type="button"
                                        className="btn-history-delete"
                                        aria-label="Delete saved request"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onDeleteRequest(
                                                colIndex,
                                                reqIndex
                                            );
                                        }}
                                    >
                                        ×
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                ))
            )}
        </div>
    );
}
