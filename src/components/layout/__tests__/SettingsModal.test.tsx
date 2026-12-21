import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SettingsModal } from '@/components/layout/SettingsModal';
import { TRANSLATIONS } from '@/data/translations';

describe('SettingsModal component', () => {
  const t = TRANSLATIONS.en;
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    language: 'en' as const,
    onLanguageChange: vi.fn(),
    theme: 'system' as const,
    onThemeChange: vi.fn(),
    onExport: vi.fn(() => '{}'),
    onImport: vi.fn(() => true),
  };
  const legalTab = () =>
    screen.getByRole('button', { name: t.settings.aboutLegalTitle });

  it('renders nothing when isOpen is false', () => {
    const { container } = render(
      <SettingsModal {...defaultProps} isOpen={false} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it('starts on the requested tab every time it opens', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<SettingsModal {...defaultProps} />);
    expect(legalTab()).toHaveAttribute('aria-pressed', 'false');
    await user.click(legalTab());
    expect(legalTab()).toHaveAttribute('aria-pressed', 'true');

    rerender(<SettingsModal {...defaultProps} isOpen={false} />);
    rerender(<SettingsModal {...defaultProps} />);
    expect(legalTab()).toHaveAttribute('aria-pressed', 'false');

    rerender(<SettingsModal {...defaultProps} isOpen={false} />);
    rerender(<SettingsModal {...defaultProps} initialTab="legal" />);
    expect(legalTab()).toHaveAttribute('aria-pressed', 'true');
  });
});
