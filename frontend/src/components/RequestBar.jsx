import { HTTP_METHODS } from '../constants/httpMethods';

export default function RequestBar({ url, setUrl, method, setMethod }) {
    return (
        <div className="request-bar">
            <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://api.example.com"
                className="input-field"
            />

            <select
                id="http-method"
                aria-label="HTTP method"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="input-field method-select"
            >
                {HTTP_METHODS.map((m) => (
                    <option key={m}>{m}</option>
                ))}
            </select>
        </div>
    );
}
