import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { HelpTooltip } from '@/components/common/HelpTooltip';

describe('HelpTooltip component', () => {
  it('names its buttons in the chosen language', async () => {
    const user = userEvent.setup();
    render(<HelpTooltip title="Limite" content="Texte" language="fr" />);

    await user.click(screen.getByRole('button', { name: 'Infos : Limite' }));
    expect(screen.getByRole('tooltip')).toHaveTextContent('Texte');

    await user.click(screen.getByRole('button', { name: 'Fermer les infos' }));
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});
