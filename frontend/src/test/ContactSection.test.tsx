import { describe, expect, it, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ContactSection } from '../components/sections/ContactSection';
import { INITIAL_PORTFOLIO } from '../data/fallbackPortfolio';

describe('ContactSection', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('renders clean email-client fields without API status', () => {
    render(<ContactSection profile={INITIAL_PORTFOLIO.profile} />);

    expect(screen.getByPlaceholderText('Your name')).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText('Subject (e.g. Software Developer Role)')
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Short message...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /send email/i })).toBeInTheDocument();
    expect(screen.queryByText(/api status/i)).not.toBeInTheDocument();
  });

  it('opens a mailto link and displays "Opening email client..." status', async () => {
    const user = userEvent.setup();
    const onNotify = vi.fn();
    let clickedHref = '';
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(function (this: HTMLAnchorElement) {
        clickedHref = this.href;
      });

    render(<ContactSection profile={INITIAL_PORTFOLIO.profile} onNotify={onNotify} />);

    await user.type(screen.getByPlaceholderText('Your name'), 'Priya Verma');
    await user.type(
      screen.getByPlaceholderText('Subject (e.g. Software Developer Role)'),
      'Software Developer Role'
    );
    await user.type(
      screen.getByPlaceholderText('Short message...'),
      'Hi Saikumari, let us connect!'
    );
    await user.click(screen.getByRole('button', { name: /send email/i }));

    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(clickedHref).toContain(`mailto:${INITIAL_PORTFOLIO.profile.email}`);
    expect(clickedHref).toContain('subject=Software%20Developer%20Role');
    expect(clickedHref).toContain('Hi%20Saikumari');
    expect(screen.getByText('Opening email client...')).toBeInTheDocument();
  });
});
