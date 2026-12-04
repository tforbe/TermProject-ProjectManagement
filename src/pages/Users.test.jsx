import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Users from './Users';

beforeEach(() => {
global.fetch = vi.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve([]) })
);
});

describe('Users Page Test', () => {
it('renders the All Users list heading', () => {
    render(<Users />);
    expect(screen.getByText(/All Users/i)).toBeTruthy();
});
});
