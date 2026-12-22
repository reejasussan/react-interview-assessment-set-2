import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from '../App.jsx';

describe('App shell', () => {
  it('renders navigation links for all five features', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /react interview assessment/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /employee directory/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /registration form/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /kanban board/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /analytics dashboard/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /notification center/i })).toBeInTheDocument();
  });
});
