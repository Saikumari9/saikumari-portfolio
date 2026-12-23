import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactSection } from '../components/sections/ContactSection';
import { INITIAL_PORTFOLIO } from '../data/fallbackPortfolio';
import { api } from '../services/api';

describe('ContactSection', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('shows validation errors for empty/invalid submissions', async () => {
    const user = userEvent.setup();
    const onNotify = vi.fn();

    render(
      <ContactSection
        profile={INITIAL_PORTFOLIO.profile}
        apiConnected={true}
        onNotify={onNotify}
      />
    );

    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByText(/please enter your full name/i)).toBeInTheDocument();
    expect(screen.getByText(/please enter a valid email address/i)).toBeInTheDocument();
    expect(screen.getByText(/brief subject/i)).toBeInTheDocument();
    expect(screen.getByText(/at least 10 characters/i)).toBeInTheDocument();
  });

  it('submits valid contact message to backend API and displays success banner', async () => {
    const user = userEvent.setup();
    const onNotify = vi.fn();
    const spy = vi.spyOn(api, 'submitContact').mockResolvedValueOnce({
      message: 'Thank you for reaching out! Your message has been saved.',
    });

    render(
      <ContactSection
        profile={INITIAL_PORTFOLIO.profile}
        apiConnected={true}
        onNotify={onNotify}
      />
    );

    await user.type(screen.getByLabelText(/full name/i), 'Priya Verma');
    await user.type(screen.getByLabelText(/email address/i), 'priya@example.com');
    await user.type(screen.getByLabelText(/subject/i), 'Backend Engineer Role');
    await user.type(
      screen.getByLabelText(/message/i),
      'We would love to discuss a Python Flask backend opportunity.'
    );
    await user.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() => expect(spy).toHaveBeenCalledTimes(1));
    expect(await screen.findByText(/your message has been sent successfully/i)).toBeInTheDocument();
    expect(onNotify).toHaveBeenCalledWith(
      expect.objectContaining({ type: 'success' })
    );
  });

  it('reports real API error cleanly without showing fake success', async () => {
    const user = userEvent.setup();
    const onNotify = vi.fn();
    vi.spyOn(api, 'submitContact').mockRejectedValueOnce(new Error('Server unavailable'));

    render(
      <ContactSection
        profile={INITIAL_PORTFOLIO.profile}
        apiConnected={false}
        onNotify={onNotify}
      />
    );

    await user.type(screen.getByLabelText(/full name/i), 'Priya Verma');
    await user.type(screen.getByLabelText(/email address/i), 'priya@example.com');
    await user.type(screen.getByLabelText(/subject/i), 'Backend Engineer Role');
    await user.type(
      screen.getByLabelText(/message/i),
      'We would love to discuss a Python Flask backend opportunity.'
    );
    await user.click(screen.getByRole('button', { name: /send message/i }));

    await waitFor(() =>
      expect(onNotify).toHaveBeenCalledWith({
        type: 'error',
        text: 'Server unavailable',
      })
    );
    expect(screen.queryByText(/your message has been sent successfully/i)).not.toBeInTheDocument();
  });
});
