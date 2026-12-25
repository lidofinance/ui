export enum ThemeName {
  light = 'light',
  dark = 'dark',
}

export const DEFAULT_THEME_NAME = ThemeName.light

// The theme cookie is shared by every site under the top-level domain, so any of them can write it:
// treat it (and anything derived from it) as untrusted input.
export const isThemeName = (value: unknown): value is ThemeName =>
  value === ThemeName.light || value === ThemeName.dark

export const themeCookieKey = 'lido-theme-manual'
export const globalStyleDataAttribute = 'data-lido-ui-global-style'

export const themeCookieMaxAge = 365 * 24 * 3600 // 365 days in seconds

export const prefersDarkThemeMediaQuery =
  typeof window !== 'undefined'
    ? window.matchMedia?.('(prefers-color-scheme: dark)')
    : undefined
