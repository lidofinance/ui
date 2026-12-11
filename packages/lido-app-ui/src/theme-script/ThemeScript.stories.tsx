import { Source } from '@storybook/addon-docs'
import { ThemeProvider, ensure, themes } from 'storybook/internal/theming'
import type { Meta, StoryObj } from '@storybook/react'

import { StoryContainer } from '../../.storybook/components'
import { Typography } from '../typography'
import { THEME_SCRIPT, THEME_SCRIPT_HASH, ThemeScript } from '.'

const meta: Meta<typeof ThemeScript> = {
  title: 'Foundations/ThemeScript',
  component: ThemeScript,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { disable: true },
    docs: {
      canvas: { sourceState: 'none' },
      description: {
        component:
          'Inline script for the document `<head>` that sets `data-lido-theme` on `<html>` before the first paint: `?theme=`, then the theme cookie, then the system theme. Without it a server-rendered page paints light and flips after hydration, because app-ui tokens switch on the attribute only. `THEME_SCRIPT` is the same code as a string and `THEME_SCRIPT_HASH` is its CSP source for `script-src`; pass `nonce` instead if the app uses nonces.',
      },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const usage = `// pages/_document.tsx (or the <head> of app/layout.tsx)
import { ThemeScript } from '@lidofinance/lido-app-ui'

<Head>
  <ThemeScript />
</Head>`

const csp = `import { THEME_SCRIPT_HASH } from '@lidofinance/lido-app-ui'

// THEME_SCRIPT_HASH is ${THEME_SCRIPT_HASH}, quotes included
const csp = \`script-src 'self' \${THEME_SCRIPT_HASH}\``

const sections = [
  { title: 'Document head', code: usage, language: 'tsx' },
  { title: 'Content Security Policy', code: csp, language: 'tsx' },
  { title: 'THEME_SCRIPT', code: THEME_SCRIPT, language: 'js' },
]

export const Usage: Story = {
  render: () => (
    // Source needs Storybook's UI theme, which isn't provided inside the story root
    <ThemeProvider theme={ensure(themes.light)}>
      <StoryContainer>
        <div style={{ display: 'grid', gap: 24, maxWidth: 800 }}>
          {sections.map(({ title, code, language }) => (
            <section key={title}>
              <Typography variant='bodyLarge' weight='semibold'>
                {title}
              </Typography>
              <Source language={language as 'tsx'} code={code} dark={false} />
            </section>
          ))}
        </div>
      </StoryContainer>
    </ThemeProvider>
  ),
}
