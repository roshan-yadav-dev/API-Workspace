import { useState } from 'react';
import { DEFAULT_BODY, DEFAULT_HEADERS } from '../constants/defaults';
import { executeApiRequest } from '../services/apiRequestService';
import { copyToClipboard } from '../services/clipboardService';
import { useAuth } from './useAuth';
import { useCollections } from './useCollections';
import { useHistory } from './useHistory';

export function useApiWorkspace() {
    const [url, setUrl] = useState('');
    const [method, setMethod] = useState('GET');
    const [body, setBody] = useState(DEFAULT_BODY);
    const [headersInput, setHeadersInput] = useState(DEFAULT_HEADERS);

    const [response, setResponse] = useState('');
    const [status, setStatus] = useState('');
    const [time, setTime] = useState('');
    const [responseSize, setResponseSize] = useState('');
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('body');

    const auth = useAuth();
    const historyState = useHistory();
    const collectionsState = useCollections();

    const clearResponse = () => {
        setResponse('');
        setStatus('');
        setTime('');
        setResponseSize('');
    };

    const loadRequest = (request) => {
        setUrl(request.url);
        setMethod(request.method);
    
        if (request.body !== undefined) {
            setBody(request.body);
            setActiveTab('body');
        }
    
        if (request.headers !== undefined) {
            setHeadersInput(request.headers);
    
            if (request.body === undefined) {
                setActiveTab('headers');
            }
        }
    };
    
    const fillFromHistory = (item) => {
        loadRequest(item);
    };
    
    const loadFromCollection = (collectionIndex, requestIndex) => {
        const request =
            collectionsState.collections[
                collectionIndex
            ]?.requests[requestIndex];
    
        if (!request) {
            return;
        }
    
        loadRequest(request);
    };

    const copyResponse = async () => {
        if (!response) {
            return;
        }

        try {
            await copyToClipboard(response);
        } catch {
            // Clipboard may be blocked outside secure context
        }
    };

    const handleSaveToCollection = (collectionIndex) => {
        collectionsState.saveToCollection(collectionIndex, {
            method,
            url,
            body: method !== 'GET' ? body : undefined,
            headers: headersInput,
        });
    };

    const handleRequest = async () => {
        if (!url.trim()) {
            setResponse('Please enter API URL');
            setActiveTab('response');
            return;
        }

        setLoading(true);
        clearResponse();

        try {
            const result = await executeApiRequest({
                url,
                method,
                body,
                headersInput,
                authConfig: auth.authConfig,
            });

            setTime(result.time);
            setStatus(result.status);
            setResponseSize(result.size);
            setResponse(result.response);

            historyState.saveHistory({
                method,
                url,
                headers: headersInput,
                ...(method !== 'GET' && { body }),
            });
            setActiveTab('response');
        } catch (err) {
            setResponse(
                err instanceof Error
                    ? err.message
                    : 'Something went wrong'
            );
            setActiveTab('response');
        } finally {
            setLoading(false);
        }
    };

    const tabClass = (tab) =>
        `tab-btn${activeTab === tab ? ' tab-btn-active' : ''}`;

    return {
        url,
        setUrl,
        method,
        setMethod,
        body,
        setBody,
        headersInput,
        setHeadersInput,
        response,
        status,
        time,
        responseSize,
        loading,
        activeTab,
        setActiveTab,
        tabClass,
        clearResponse,
        copyResponse,
        handleRequest,
        fillFromHistory,
        loadFromCollection,
        handleSaveToCollection,
        ...auth,
        ...historyState,
        ...collectionsState,
    };
}
