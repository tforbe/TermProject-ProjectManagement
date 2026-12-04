import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import SignUp from './SignUp';

describe('SignUp Page Test', () => {
it('renders the Sign Up form', () => {
    render(
    <BrowserRouter>
        <SignUp />
    </BrowserRouter>
    );
    expect(screen.getByRole('heading', { name: /Sign Up/i })).toBeTruthy();
});
});
