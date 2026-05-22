import { useState } from 'react';
import { DEFAULT_API_KEY_HEADER } from '../constants/defaults';

export function useAuth() {
    const [authType, setAuthType] = useState('none');
    const [bearerToken, setBearerToken] = useState('');
    const [apiKey, setApiKey] = useState('');
    const [apiKeyHeader, setApiKeyHeader] = useState(DEFAULT_API_KEY_HEADER);
    const [basicUser, setBasicUser] = useState('');
    const [basicPassword, setBasicPassword] = useState('');

    const authConfig = {
        type: authType,
        bearerToken,
        apiKey,
        apiKeyHeader,
        basicUser,
        basicPassword,
    };

    return {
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
        authConfig,
    };
}
