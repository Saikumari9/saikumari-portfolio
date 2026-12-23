import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SectionHeader } from '../components/common/SectionHeader';
import { ProjectThumbnail } from '../components/sections/ProjectThumbnail';
import { Toast } from '../components/common/Toast';

describe('Core UI components', () => {
  it('renders SectionHeader with eyebrow, title, and subtitle', () => {
    render(
      <SectionHeader
        eyebrow="04 / Work"
        title="FEATURED PROJECTS"
        subtitle="Backend and full-stack builds."
      />
    );
    expect(screen.getByText('04 / Work')).toBeInTheDocument();
    expect(screen.getByText('FEATURED PROJECTS')).toBeInTheDocument();
    expect(screen.getByText('Backend and full-stack builds.')).toBeInTheDocument();
  });

  it('renders ProjectThumbnail cleanly for all themes including hospital', () => {
    const themes = ['audio', 'video', 'scraper', 'hospital', 'backend', 'ai', 'cloud'] as const;
    for (const theme of themes) {
      const { unmount } = render(<ProjectThumbnail theme={theme} code="01" />);
      expect(screen.getByText('PROJECT 01')).toBeInTheDocument();
      unmount();
    }
  });

  it('renders Toast notification text and dismiss button', () => {
    const onDismiss = vi.fn();
    render(<Toast toast={{ type: 'success', text: 'Saved!' }} onDismiss={onDismiss} />);
    expect(screen.getByText('Saved!')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /dismiss notification/i })).toBeInTheDocument();
  });
});
