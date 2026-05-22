# API Tester — Project Progress

## Day 1

**Completed:** frontend setup, backend setup, API tester UI

## Day 2

**Completed:** GET functionality, URL input, response viewer

## Day 3

**Completed:** POST functionality, request body input, response formatting

## Day 4–5

**Completed:**

- Headers JSON editor with validation
- HTTP methods (GET, POST, PUT, PATCH, DELETE)
- Response metrics (status, time, size)
- Copy response
- Request history (localStorage, click-to-fill, delete)
- History search filter

## Day 6 — Developer Workspace

**Completed:**

- Renamed UI to **Developer Workspace**
- **Tabs:** Body, Headers, Response, History (single active panel)
- **Search history** — filter by URL or method
- **Collections** — create folders, save/load/delete requests (`api-collections` in localStorage)
- **Format JSON** — Body and Headers tabs
- **Auth dropdown** — No Auth, Bearer Token, API Key, Basic Auth (merged into request headers)
- **Syntax highlighting** — JSON responses via `react-syntax-highlighter`

**How to test manually**

1. `cd frontend && npm run dev`
2. Tabs: switch Body / Headers / Response / History
3. Headers: paste invalid JSON → Send → `Invalid JSON in headers`
4. Body tab → Format → pretty-printed JSON
5. Auth: Bearer → enter token → Send → `Authorization` sent on request
6. History: search box filters list; click row to refill URL/method/body/headers
7. Collections: create "Auth APIs" → Save current → click saved request to load
8. Response tab: JSON shows highlighted block; Copy copies text

**Run automated tests**

```bash
cd frontend
npm test
```
