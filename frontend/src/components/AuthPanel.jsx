import { AUTH_TYPES } from '../constants/httpMethods';

export default function AuthPanel({
    authType,
    setAuthType,
    bearerToken,
    setBearerToken,
    apiKey,
    setApiKey,
    apiKeyHeader,
    setApiKeyHeader,
    basicUser,
    setBasicUser,
    basicPassword,
    setBasicPassword,
}) {
    return (
        <div className="auth-section">
            <label className="input-label" htmlFor="auth-type">
                Authentication
            </label>
            <select
                id="auth-type"
                value={authType}
                onChange={(e) => setAuthType(e.target.value)}
                className="input-field"
            >
                {AUTH_TYPES.map(({ value, label }) => (
                    <option key={value} value={value}>
                        {label}
                    </option>
                ))}
            </select>

            {authType === 'bearer' && (
                <input
                    type="text"
                    value={bearerToken}
                    onChange={(e) => setBearerToken(e.target.value)}
                    placeholder="Bearer token"
                    className="input-field"
                />
            )}

            {authType === 'apikey' && (
                <>
                    <input
                        type="text"
                        value={apiKeyHeader}
                        onChange={(e) => setApiKeyHeader(e.target.value)}
                        placeholder="Header name (e.g. X-API-Key)"
                        className="input-field"
                    />
                    <input
                        type="text"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        placeholder="API key value"
                        className="input-field"
                    />
                </>
            )}

            {authType === 'basic' && (
                <>
                    <input
                        type="text"
                        value={basicUser}
                        onChange={(e) => setBasicUser(e.target.value)}
                        placeholder="Username"
                        className="input-field"
                    />
                    <input
                        type="password"
                        value={basicPassword}
                        onChange={(e) => setBasicPassword(e.target.value)}
                        placeholder="Password"
                        className="input-field"
                    />
                </>
            )}
        </div>
    );
}
