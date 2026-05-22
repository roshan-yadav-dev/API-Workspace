import { render, screen, within, cleanup, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import ApiForm from './ApiForm';

vi.mock('react-syntax-highlighter', () => ({
    Prism: ({ children }) => (
        <pre data-testid="syntax-highlighter">{children}</pre>
    ),
}));

vi.mock(
    'react-syntax-highlighter/dist/esm/styles/prism',
    () => ({ oneDark: {} })
);

function getTabPanel() {
    return screen.getByRole('tabpanel');
}

function clickTab(name) {
    const tablist = screen.getByRole('tablist');
    return within(tablist).getByRole('tab', { name });
}

describe('Developer Workspace', () => {
    beforeEach(() => {
        localStorage.clear();
        vi.stubGlobal('fetch', vi.fn());
    });

    afterEach(() => {
        cleanup();
    });

    it('shows Developer Workspace title', () => {
        render(<ApiForm />);
        expect(
            screen.getByRole('heading', { name: 'Developer Workspace' })
        ).toBeInTheDocument();
    });

    it('switches tabs and shows only active panel content', async () => {
        const user = userEvent.setup();
        render(<ApiForm />);
        const panel = getTabPanel();

        expect(
            within(panel).getByText(/GET requests do not send a body/)
        ).toBeInTheDocument();

        await user.click(clickTab('Headers'));
        expect(
            within(panel).getByText('Headers', { selector: '.panel-label' })
        ).toBeInTheDocument();
        expect(
            within(panel).queryByText(/GET requests do not send a body/)
        ).not.toBeInTheDocument();

        await user.click(clickTab('Response'));
        expect(
            within(panel).getByText(/Response will appear here/)
        ).toBeInTheDocument();

        await user.click(clickTab('History'));
        expect(
            within(panel).getByPlaceholderText('Search history')
        ).toBeInTheDocument();
    });

    it('formats request body JSON on Format click', async () => {
        const user = userEvent.setup();
        render(<ApiForm />);

        await user.selectOptions(
            screen.getByLabelText('HTTP method'),
            'POST'
        );
        const bodyTextarea = within(getTabPanel()).getByLabelText(
            'Request body'
        );

        fireEvent.change(bodyTextarea, {
            target: { value: '{"a":1,"b":{"x":2}}' },
        });

        await user.click(
            within(getTabPanel()).getByRole('button', { name: 'Format' })
        );

        expect(bodyTextarea.value).toContain('"a": 1');
        expect(bodyTextarea.value).toContain('"x": 2');
    });

    it('filters history by search', async () => {
        const user = userEvent.setup();
        localStorage.setItem(
            'api-history',
            JSON.stringify([
                { method: 'GET', url: 'https://api.example.com/users' },
                { method: 'POST', url: 'https://api.example.com/posts' },
            ])
        );

        render(<ApiForm />);
        await user.click(clickTab('History'));
        const panel = getTabPanel();

        expect(within(panel).getByText(/users/)).toBeInTheDocument();
        expect(within(panel).getByText(/posts/)).toBeInTheDocument();

        await user.type(
            within(panel).getByPlaceholderText('Search history'),
            'posts'
        );

        expect(within(panel).queryByText(/users/)).not.toBeInTheDocument();
        expect(within(panel).getByText(/posts/)).toBeInTheDocument();
    });

    it('creates a collection and saves current request', async () => {
        const user = userEvent.setup();
        render(<ApiForm />);

        await user.type(
            screen.getByPlaceholderText('https://api.example.com'),
            'https://api.example.com/login'
        );
        await user.selectOptions(
            screen.getByLabelText('HTTP method'),
            'POST'
        );

        await user.click(clickTab('History'));
        const panel = getTabPanel();

        await user.type(
            within(panel).getByPlaceholderText('New collection name'),
            'Auth APIs'
        );
        await user.click(
            within(panel).getByRole('button', { name: 'Create' })
        );

        expect(within(panel).getByText('Auth APIs')).toBeInTheDocument();

        const collectionCard = within(panel)
            .getByText('Auth APIs')
            .closest('.collection-card');
        await user.click(
            within(collectionCard).getByRole('button', {
                name: 'Save current',
            })
        );

        expect(
            within(collectionCard).getByText(/login/)
        ).toBeInTheDocument();

        const saved = JSON.parse(localStorage.getItem('api-collections'));
        expect(saved[0].name).toBe('Auth APIs');
        expect(saved[0].requests[0].url).toContain('login');
    });

    it('shows bearer auth field when Bearer Token selected', async () => {
        const user = userEvent.setup();
        render(<ApiForm />);

        await user.selectOptions(
            screen.getByLabelText('Authentication'),
            'bearer'
        );

        expect(
            screen.getByPlaceholderText('Bearer token')
        ).toBeInTheDocument();
    });

    it('fills url and method when history item is clicked', async () => {
        const user = userEvent.setup();
        localStorage.setItem(
            'api-history',
            JSON.stringify([
                {
                    method: 'GET',
                    url: 'https://jsonplaceholder.typicode.com/todos/1',
                },
            ])
        );

        render(<ApiForm />);
        await user.click(clickTab('History'));
        await user.click(
            within(getTabPanel()).getByText(/todos\/1/)
        );

        expect(
            screen.getByPlaceholderText('https://api.example.com')
        ).toHaveValue('https://jsonplaceholder.typicode.com/todos/1');
    });
});
