import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { ThemeToggleButton } from './ThemeToggleButton';

jest.mock('../../ThemeSelector/ThemeSelectorDrawer', () => ({
  ThemeSelectorDrawer: ({ onClose }: { onClose: () => void }) => (
    <div data-testid="theme-selector-drawer">
      <button onClick={onClose}>Close</button>
    </div>
  ),
}));

describe('ThemeToggleButton', () => {
  it('opens the theme selector drawer when clicked', async () => {
    const user = userEvent.setup();

    render(<ThemeToggleButton />);

    expect(screen.queryByTestId('theme-selector-drawer')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Change theme' }));

    expect(screen.getByTestId('theme-selector-drawer')).toBeInTheDocument();
  });
});
