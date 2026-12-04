import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import Profile from './Profile';

describe('Profile Page Test', () => {
it('renders the Profile form for a signed-in user', () => {
    render(
    <BrowserRouter>
        <Profile user={{ _id: '123', name: 'Test User', email: 'test@example.com' }} setUser={vi.fn()} />
    </BrowserRouter>
    );
    expect(screen.getByText(/My Profile/i)).toBeTruthy();
});
});
