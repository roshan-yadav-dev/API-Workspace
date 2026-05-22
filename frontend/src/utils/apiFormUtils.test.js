import { describe, expect, it } from 'vitest';
import { applyAuthToHeaders } from './authUtils';
import { filterHistory } from './filterHistory';
import { formatJsonString, isJsonString } from './jsonUtils';

describe('filterHistory', () => {
    const history = [
        { method: 'GET', url: 'https://api.example.com/users' },
        { method: 'POST', url: 'https://api.example.com/posts' },
        { method: 'GET', url: 'https://api.example.com/todos' },
    ];

    it('returns all items with original indices when search is empty', () => {
        const result = filterHistory(history, '');
        expect(result).toHaveLength(3);
        expect(result[0].index).toBe(0);
    });

    it('filters by URL (case insensitive)', () => {
        const result = filterHistory(history, 'POST');
        expect(result).toHaveLength(1);
        expect(result[0].item.method).toBe('POST');
    });

    it('filters by method', () => {
        const result = filterHistory(history, 'users');
        expect(result).toHaveLength(1);
        expect(result[0].item.url).toContain('users');
    });
});

describe('applyAuthToHeaders', () => {
    it('adds Bearer token', () => {
        const result = applyAuthToHeaders(
            { 'Content-Type': 'application/json' },
            { type: 'bearer', bearerToken: 'abc123' }
        );
        expect(result.Authorization).toBe('Bearer abc123');
    });

    it('adds API key with custom header', () => {
        const result = applyAuthToHeaders(
            {},
            {
                type: 'apikey',
                apiKey: 'key-1',
                apiKeyHeader: 'X-Custom-Key',
            }
        );
        expect(result['X-Custom-Key']).toBe('key-1');
    });

    it('adds Basic auth', () => {
        const result = applyAuthToHeaders(
            {},
            {
                type: 'basic',
                basicUser: 'user',
                basicPassword: 'pass',
            }
        );
        expect(result.Authorization).toBe(`Basic ${btoa('user:pass')}`);
    });

    it('leaves headers unchanged for none', () => {
        const result = applyAuthToHeaders(
            { Accept: 'application/json' },
            { type: 'none' }
        );
        expect(result).toEqual({ Accept: 'application/json' });
    });
});

describe('formatJsonString', () => {
    it('pretty-prints JSON', () => {
        const result = formatJsonString('{"a":1,"b":{"x":2}}');
        expect(result).toContain('"a": 1');
        expect(result).toContain('"x": 2');
    });
});

describe('isJsonString', () => {
    it('returns true for valid JSON', () => {
        expect(isJsonString('{"id":1}')).toBe(true);
    });

    it('returns false for plain text', () => {
        expect(isJsonString('not json')).toBe(false);
    });
});
