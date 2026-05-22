export function applyAuthToHeaders(headers, auth) {
    const merged = { ...headers };

    if (auth.type === 'bearer' && auth.bearerToken) {
        merged.Authorization = `Bearer ${auth.bearerToken}`;
    } else if (auth.type === 'apikey' && auth.apiKey) {
        merged[auth.apiKeyHeader || 'X-API-Key'] = auth.apiKey;
    } else if (auth.type === 'basic' && auth.basicUser) {
        const encoded = btoa(
            `${auth.basicUser}:${auth.basicPassword ?? ''}`
        );
        merged.Authorization = `Basic ${encoded}`;
    }

    return merged;
}
