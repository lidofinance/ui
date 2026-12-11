import { createHash } from 'node:crypto'

import { themeCookieKey } from '@lidofinance/lido-shared-ui'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { ThemeScript } from './ThemeScript'
import { THEME_SCRIPT, THEME_SCRIPT_HASH } from './constants'

const root = document.documentElement

const run = ({
  search = '',
  cookie,
  systemDark = false,
}: { search?: string; cookie?: string; systemDark?: boolean } = {}) => {
  window.history.replaceState(null, '', `/${search}`)
  if (cookie) document.cookie = `${themeCookieKey}=${cookie}`
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: systemDark })),
  )
  new Function(THEME_SCRIPT)()
}

afterEach(() => {
  vi.unstubAllGlobals()
  document.cookie = `${themeCookieKey}=; max-age=0`
  window.history.replaceState(null, '', '/')
  delete root.dataset.lidoTheme
})

describe('THEME_SCRIPT', () => {
  it('matches THEME_SCRIPT_HASH', () => {
    const digest = createHash('sha256').update(THEME_SCRIPT).digest('base64')
    expect(THEME_SCRIPT_HASH).toBe(`'sha256-${digest}'`)
  })

  it('follows the system theme without a cookie', () => {
    run({ systemDark: true })
    expect(root.dataset.lidoTheme).toBe('dark')
  })

  it('falls back to light', () => {
    run()
    expect(root.dataset.lidoTheme).toBe('light')
  })

  it('prefers the cookie over the system theme', () => {
    run({ cookie: 'light', systemDark: true })
    expect(root.dataset.lidoTheme).toBe('light')
  })

  it('ignores an unknown cookie value', () => {
    run({ cookie: 'sepia', systemDark: true })
    expect(root.dataset.lidoTheme).toBe('dark')
  })

  it('prefers ?theme= over the cookie', () => {
    run({ search: '?theme=DARK', cookie: 'light' })
    expect(root.dataset.lidoTheme).toBe('dark')
  })

  it('puts the attribute back when it is removed', async () => {
    run({ systemDark: true })
    delete root.dataset.lidoTheme
    await vi.waitFor(() => expect(root.dataset.lidoTheme).toBe('dark'))
  })
})

describe('ThemeScript', () => {
  it('renders the script unescaped, with the nonce', () => {
    const html = renderToStaticMarkup(<ThemeScript nonce='abc' />)
    expect(html).toBe(`<script nonce="abc">${THEME_SCRIPT}</script>`)
  })
})
