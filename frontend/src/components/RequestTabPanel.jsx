import { tryFormatJson } from '../utils/jsonUtils';

export default function RequestTabPanel({
    activeTab,
    method,
    body,
    setBody,
    headersInput,
    setHeadersInput,
}) {
    if (activeTab === 'body') {
        return (
            <div className="form-group">
                {method === 'GET' ? (
                    <p className="tab-hint">
                        GET requests do not send a body.
                    </p>
                ) : (
                    <>
                        <div className="panel-toolbar">
                            <p className="input-label panel-label">
                                Request Body
                            </p>
                            <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => tryFormatJson(body, setBody)}
                            >
                                Format
                            </button>
                        </div>
                        <textarea
                            id="request-body"
                            aria-label="Request body"
                            rows={10}
                            value={body}
                            onChange={(e) => setBody(e.target.value)}
                            className="input-field code-input"
                        />
                    </>
                )}
            </div>
        );
    }

    if (activeTab === 'headers') {
        return (
            <div className="form-group">
                <div className="panel-toolbar">
                    <p className="input-label panel-label">Headers</p>
                    <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() =>
                            tryFormatJson(headersInput, setHeadersInput)
                        }
                    >
                        Format
                    </button>
                </div>
                <textarea
                    id="request-headers"
                    aria-label="Request headers"
                    rows={10}
                    value={headersInput}
                    onChange={(e) => setHeadersInput(e.target.value)}
                    className="input-field code-input"
                />
            </div>
        );
    }

    return null;
}
