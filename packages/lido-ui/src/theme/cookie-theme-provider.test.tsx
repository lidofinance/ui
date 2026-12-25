import { render, screen, fireEvent } from '@testing-library/react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { Button } from '../button/index.js'
import { CookieThemeProvider } from './cookie-theme-provider.js'
import { themeCookieKey, ThemeName } from './constants.js'
import { ScriptThemeValue } from './document-head-contents/element-theme-script.js'
import { useThemeToggle } from './hooks.js'
import { getThemeNameFromCookies } from './utils/cookies.js'

const setCookie = (value: string) => {
  document.cookie = `${themeCookieKey}=${value};path=/`
}

const ThemeNameProbe = () => (
  <span data-testid='theme-name'>{useThemeToggle().themeName}</span>
)

const renderApp = (props: Parameters<typeof CookieThemeProvider>[0] = {}) =>
  render(
    <CookieThemeProvider {...props}>
      <Button>Stake</Button>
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

  it.each(['x', 'Dark', 'darker', 'constructor', '__proto__', 'toString'])(
    'ignores the unknown value %s',
    (value) => {
      setCookie(value)
      expect(getThemeNameFromCookies()).toBeNull()
    },
  )

  it('returns null without the cookie', () => {
    expect(getThemeNameFromCookies()).toBeNull()
  })
})

describe('CookieThemeProvider', () => {
  it('follows a valid theme cookie', () => {
    setCookie('dark')
    renderApp()

    expect(screen.getByTestId('theme-name').textContent).toBe('dark')
    expect(document.documentElement.dataset.lidoTheme).toBe('dark')
  })

  it.each(['x', 'constructor', '__proto__'])(
    'keeps rendering when the theme cookie is %s',
    (value) => {
      setCookie(value)
      renderApp()

      expect(screen.getByRole('button').textContent).toBe('Stake')
      expect(screen.getByTestId('theme-name').textContent).toBe('light')
      expect(document.documentElement.dataset.lidoTheme).toBe('light')
    },
  )

  it('keeps the current theme when an unknown cookie shows up on focus', () => {
    setCookie('dark')
    renderApp()
    setCookie('x')
    fireEvent.focus(window)

    expect(screen.getByRole('button').textContent).toBe('Stake')
    expect(screen.getByTestId('theme-name').textContent).toBe('dark')
  })

  // apps read the cookie on the server and pass it straight into the provider
  it.each(['initialThemeName', 'overrideThemeName'] as const)(
    'keeps rendering when %s is not a known theme',
    (prop) => {
      renderApp({ [prop]: 'x' as ThemeName })

      expect(screen.getByRole('button').textContent).toBe('Stake')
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
    const code = html.replace(/^<script>|<\/script>$/g, '')
    const textarea = document.createElement('textarea')
    textarea.innerHTML = code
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
