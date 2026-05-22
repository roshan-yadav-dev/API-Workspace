import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { isJsonString } from '../utils/jsonUtils';

export default function ResponsePanel({
    status,
    time,
    responseSize,
    response,
    onCopy,
}) {
    return (
        <div className="form-group">
            {(status || time || responseSize) && (
                <div className="response-metrics">
                    {status && <span>Status: {status}</span>}
                    {time && <span>Time: {time}</span>}
                    {responseSize && <span>Size: {responseSize}</span>}
                </div>
            )}

            <div className="response-header">
                <h2 className="history-title response-heading">Response</h2>
                <button
                    type="button"
                    onClick={onCopy}
                    disabled={!response}
                    className={`btn btn-secondary${!response ? ' btn-disabled' : ''}`}
                >
                    Copy
                </button>
            </div>

            {response ? (
                isJsonString(response) ? (
                    <div className="syntax-panel">
                        <SyntaxHighlighter
                            language="json"
                            style={oneDark}
                            customStyle={{
                                margin: 0,
                                borderRadius: '0.5rem',
                                fontSize: '0.875rem',
                            }}
                        >
                            {response}
                        </SyntaxHighlighter>
                    </div>
                ) : (
                    <pre className="response-plain">{response}</pre>
                )
            ) : (
                <p className="tab-hint">
                    Response will appear here after you send a request.
                </p>
            )}
        </div>
    );
}
