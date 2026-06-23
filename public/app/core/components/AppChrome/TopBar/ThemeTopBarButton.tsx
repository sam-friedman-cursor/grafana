import { memo } from 'react';

import { t } from '@grafana/i18n';
import { reportInteraction } from '@grafana/runtime';
import { ToolbarButton, useTheme2 } from '@grafana/ui';
import { toggleTheme } from 'app/core/services/theme';

export const ThemeTopBarButton = memo(function ThemeTopBarButton() {
  const theme = useTheme2();
  const isDark = theme.isDark;

  const onToggleTheme = () => {
    const toTheme = isDark ? 'light' : 'dark';
    reportInteraction('grafana_preferences_theme_changed', {
      toTheme,
      preferenceType: 'top_bar_toggle',
    });
    toggleTheme(false);
  };

  return (
    <ToolbarButton
      iconOnly
      icon={isDark ? 'sun' : 'moon'}
      aria-label={
        isDark
          ? t('navigation.theme-toggle.switch-to-light', 'Switch to light theme')
          : t('navigation.theme-toggle.switch-to-dark', 'Switch to dark theme')
      }
      tooltip={
        isDark
          ? t('navigation.theme-toggle.switch-to-light', 'Switch to light theme')
          : t('navigation.theme-toggle.switch-to-dark', 'Switch to dark theme')
      }
      onClick={onToggleTheme}
    />
  );
});
