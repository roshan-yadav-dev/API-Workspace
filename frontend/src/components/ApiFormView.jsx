import { WORKSPACE_TABS } from '../constants/tabs';
import AuthPanel from './AuthPanel';
import CollectionPanel from './CollectionPanel';
import HistoryPanel from './HistoryPanel';
import RequestBar from './RequestBar';
import RequestTabPanel from './RequestTabPanel';
import ResponsePanel from './ResponsePanel';
import Navbar from './Navbar';

export default function ApiFormView({ ws }) {
    return (
        <div className="api-tester-wrapper">
            <div className="app-shell">
                <Navbar />
                <div className="api-tester-card">
                    <h1 className="api-tester-title">API Workspace</h1>

                    <div className="api-tester-form">
                        <RequestBar
                            url={ws.url}
                            setUrl={ws.setUrl}
                            method={ws.method}
                            setMethod={ws.setMethod}
                        />

                        <AuthPanel
                            authType={ws.authType}
                            setAuthType={ws.setAuthType}
                            bearerToken={ws.bearerToken}
                            setBearerToken={ws.setBearerToken}
                            apiKey={ws.apiKey}
                            setApiKey={ws.setApiKey}
                            apiKeyHeader={ws.apiKeyHeader}
                            setApiKeyHeader={ws.setApiKeyHeader}
                            basicUser={ws.basicUser}
                            setBasicUser={ws.setBasicUser}
                            basicPassword={ws.basicPassword}
                            setBasicPassword={ws.setBasicPassword}
                        />

                        <div
                            className="tab-bar"
                            role="tablist"
                            aria-label="Request sections"
                        >
                            {WORKSPACE_TABS.map(({ id, label }) => (
                                <button
                                    key={id}
                                    type="button"
                                    role="tab"
                                    aria-selected={ws.activeTab === id}
                                    className={ws.tabClass(id)}
                                    onClick={() => ws.setActiveTab(id)}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>

                        <div className="tab-panel" role="tabpanel">
                            {(ws.activeTab === 'body' ||
                                ws.activeTab === 'headers') && (
                                <RequestTabPanel
                                    activeTab={ws.activeTab}
                                    method={ws.method}
                                    body={ws.body}
                                    setBody={ws.setBody}
                                    headersInput={ws.headersInput}
                                    setHeadersInput={ws.setHeadersInput}
                                />
                            )}

                            {ws.activeTab === 'response' && (
                                <ResponsePanel
                                    status={ws.status}
                                    time={ws.time}
                                    responseSize={ws.responseSize}
                                    response={ws.response}
                                    onCopy={ws.copyResponse}
                                />
                            )}

                            {ws.activeTab === 'history' && (
                                <div className="history-section">
                                    <HistoryPanel
                                        history={ws.history}
                                        filteredHistory={ws.filteredHistory}
                                        search={ws.search}
                                        setSearch={ws.setSearch}
                                        onSelect={ws.fillFromHistory}
                                        onDelete={ws.deleteHistory}
                                    />
                                    <CollectionPanel
                                        collections={ws.collections}
                                        newCollectionName={ws.newCollectionName}
                                        setNewCollectionName={
                                            ws.setNewCollectionName
                                        }
                                        onCreate={ws.createCollection}
                                        onDeleteCollection={ws.deleteCollection}
                                        onSaveCurrent={
                                            ws.handleSaveToCollection
                                        }
                                        onLoadRequest={ws.loadFromCollection}
                                        onDeleteRequest={
                                            ws.deleteCollectionRequest
                                        }
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="button-group">
                        <button
                            type="button"
                            onClick={ws.handleRequest}
                            disabled={ws.loading}
                            className={`btn btn-primary${ws.loading ? ' btn-disabled' : ''}`}
                        >
                            {ws.loading ? 'Sending...' : `Send ${ws.method}`}
                        </button>
                        <button
                            type="button"
                            onClick={ws.clearResponse}
                            className="btn btn-danger"
                        >
                            Clear
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
