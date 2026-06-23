import { memo } from 'react';
import { useToggle } from 'react-use';

import { t } from '@grafana/i18n';
import { ToolbarButton } from '@grafana/ui';

import { ThemeSelectorDrawer } from '../../ThemeSelector/ThemeSelectorDrawer';

export const ThemeToggleButton = memo(function ThemeToggleButton() {
  const [showThemeDrawer, onToggleThemeDrawer] = useToggle(false);

  return (
    <>
      <ToolbarButton
        iconOnly
        icon="palette"
        aria-label={t('navigation.theme.aria-label', 'Change theme')}
        tooltip={t('navigation.theme.tooltip', 'Change theme')}
        onClick={onToggleThemeDrawer}
      />
      {showThemeDrawer && <ThemeSelectorDrawer onClose={onToggleThemeDrawer} />}
    </>
  );
});
