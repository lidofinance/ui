import { render, screen, fireEvent } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { CookieThemeProvider } from './cookie-theme-provider'
import { themeCookieKey, ThemeName } from './constants'
import { ScriptThemeValue } from './document-head-contents/element-theme-script'
import { useThemeToggle } from './use-theme-toggle'
import { getThemeNameFromCookies } from './utils/cookies'

const setCookie = (value: string) => {
  document.cookie = `${themeCookieKey}=${value};path=/`
}

const ThemeNameProbe = () => (
  <span data-testid='theme-name'>{useThemeToggle().themeName}</span>
)

const renderApp = (props: Parameters<typeof CookieThemeProvider>[0] = {}) =>
  render(
    <CookieThemeProvider {...props}>
      <ThemeNameProbe />
    </CookieThemeProvider>,
  )

afterEach(() => {
  document.cookie = `${themeCookieKey}=;path=/;max-age=0`
  delete document.documentElement.dataset.lidoTheme
  vi.unstubAllGlobals()
})

describe('getThemeNameFromCookies', () => {
  it.each([ThemeName.light, ThemeName.dark])('returns %s', (name) => {
    setCookie(name)
    expect(getThemeNameFromCookies()).toBe(name)
  })

  it.each(['x', 'Dark', 'darker', 'constructor', '__proto__'])(
    'ignores the unknown value %s',
    (value) => {
      setCookie(value)
      expect(getThemeNameFromCookies()).toBeNull()
    },
  )
})

describe('CookieThemeProvider', () => {
  it('follows a valid theme cookie', () => {
    setCookie('dark')
    renderApp()

    expect(screen.getByTestId('theme-name').textContent).toBe('dark')
    expect(document.documentElement.dataset.lidoTheme).toBe('dark')
  })

  it('ignores an unknown theme cookie', () => {
    setCookie('x')
    renderApp()

    expect(screen.getByTestId('theme-name').textContent).toBe('light')
    expect(document.documentElement.dataset.lidoTheme).toBe('light')
  })

  it('keeps the current theme when an unknown cookie shows up on focus', () => {
    setCookie('dark')
    renderApp()
    setCookie('x')
    fireEvent.focus(window)

    expect(screen.getByTestId('theme-name').textContent).toBe('dark')
  })

  it.each(['initialThemeName', 'overrideThemeName'] as const)(
    'ignores %s when it is not a known theme',
    (prop) => {
      renderApp({ [prop]: 'x' as ThemeName })

      expect(screen.getByTestId('theme-name').textContent).toBe('light')
      expect(document.documentElement.dataset.lidoTheme).toBe('light')
    },
  )
})

describe('ScriptThemeValue', () => {
  const runInlineScript = () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: false,
      addEventListener: () => undefined,
    }))
    const html = renderToStaticMarkup(<ScriptThemeValue />)
    const textarea = document.createElement('textarea')
    textarea.innerHTML = html.replace(/^<script>|<\/script>$/g, '')
    new Function(textarea.value)()
  }

  it('applies a valid theme cookie', () => {
    setCookie('dark')
    runInlineScript()
    expect(document.documentElement.dataset.lidoTheme).toBe('dark')
  })

  it('does not put an unknown cookie value on the document', () => {
    setCookie('x')
    runInlineScript()
    expect(document.documentElement.dataset.lidoTheme).toBeUndefined()
  })
})
