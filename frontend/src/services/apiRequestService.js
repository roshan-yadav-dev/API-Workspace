import { applyAuthToHeaders } from '../utils/authUtils';
import { formatSize } from '../utils/formatSize';

export async function executeApiRequest({
    url,
    method,
    body,
    headersInput,
    authConfig,
}) {
    let parsedHeaders;

    try {
        parsedHeaders = JSON.parse(headersInput);
    } catch {
        throw new Error('Invalid JSON in headers');
    }

    parsedHeaders = applyAuthToHeaders(parsedHeaders, authConfig);

    const options = {
        method,
        headers: parsedHeaders,
    };

    if (method !== 'GET') {
        try {
            options.body = JSON.stringify(JSON.parse(body));
        } catch {
            throw new Error('Invalid JSON in request body');
        }
    }

    const start = performance.now();
    const res = await fetch(url, options);
    const text = await res.text();
    const end = performance.now();

    const size = new Blob([text]).size;
    let formattedResponse = text;

    try {
        formattedResponse = JSON.stringify(JSON.parse(text), null, 2);
    } catch {
        // keep raw text
    }

    return {
        status: `${res.status} ${res.statusText}`,
        time: `${Math.round(end - start)} ms`,
        size: formatSize(size),
        response: formattedResponse,
    };
}
