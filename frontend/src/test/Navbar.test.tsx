import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';

describe('Navbar', () => {
  it('renders brand mark, reference navigation links, and Hire Me button without admin link', () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByText('SAIKUMARI PILLI')).toBeInTheDocument();
    const expected = ['About', 'Skills', 'Projects', 'Services', 'Contact'];
    for (const label of expected) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument();
    }
    expect(screen.getByRole('link', { name: /Hire Me/i })).toHaveAttribute('href', '#contact');
    expect(screen.queryByRole('link', { name: /Admin/i })).not.toBeInTheDocument();
  });

  it('toggles mobile navigation drawer on hamburger click', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Navbar />
      </MemoryRouter>
    );

    const toggle = screen.getByRole('button', { name: /open navigation menu/i });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
  });
});
