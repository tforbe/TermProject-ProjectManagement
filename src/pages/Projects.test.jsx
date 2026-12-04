import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Projects from './Projects';

beforeEach(() => {
global.fetch = vi.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve([]) })
);
});

describe('Projects Page Test', () => {
it('renders the Project', () => {
    render(<Projects user={{ name: 'Test User' }} />);
    expect(screen.getByText(/Project Workspace/i)).toBeTruthy();
});
});
