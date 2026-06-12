/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

// constants/Colors.ts
// Paleta oficial de Brugy — dark mode y light mode

export const Colors = {
  light: {
    text: '#1A1245',
    textSecondary: '#534AB7',
    textMuted: '#AFA9EC',
    background: '#F5F4FF',
    backgroundCard: '#FFFFFF',
    backgroundInput: '#EEEDFE',
    tint: '#7F77DD',
    primary: '#7F77DD',
    primaryDark: '#534AB7',
    ice: '#2EB0CC',
    green: '#5A8F1E',
    greenBg: '#E8F5DC',
    border: '#CECBF6',
    borderLight: '#E2E0FA',
    streak: '#D4890A',
    tabIconDefault: '#AFA9EC',
    tabIconSelected: '#7F77DD',
  },
  dark: {
    text: '#EEEDFE',
    textSecondary: '#AFA9EC',
    textMuted: '#534AB7',
    background: '#0D0820',
    backgroundCard: '#150D35',
    backgroundInput: '#1A1040',
    tint: '#7F77DD',
    primary: '#7F77DD',
    primaryDark: '#3C3489',
    ice: '#5DD6F0',
    green: '#97C459',
    greenBg: '#0D2706',
    border: '#2A1860',
    borderLight: '#3C3489',
    streak: '#EF9F27',
    tabIconDefault: '#534AB7',
    tabIconSelected: '#7F77DD',
  },
};

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
