import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import SignIn from './SignIn';

describe('SignIn Page Test', () => {
it('renders the Sign In form', () => {
    render(
    <BrowserRouter>
        <SignIn setUser={vi.fn()} />
    </BrowserRouter>
    );
    expect(screen.getByRole('heading', { name: /Sign In/i })).toBeTruthy();
});
});
