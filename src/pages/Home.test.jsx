import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import Home from './Home';

beforeEach(() => {
global.fetch = vi.fn(() =>
    Promise.resolve({ ok: true, json: () => Promise.resolve([]) })
);
});

describe('Home Page Test', () => {
it('renders the Home page', () => {
    render(
    <BrowserRouter>
        <Home user={null} />
    </BrowserRouter>
    );
    expect(screen.getByText(/Project Management/i)).toBeTruthy();
});
});
