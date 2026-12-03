import { createElement } from 'react'
import { addons } from '@storybook/manager-api'
import { STORY_PREPARED } from 'storybook/internal/core-events'
import { themes } from 'storybook/internal/theming'

import pkg from '../package.json'
import { brandTitle } from '../../../storybook-shared/brandTitle'

const deprecatedBadge = {
  padding: '1px 5px',
  borderRadius: 4,
  background: 'rgb(206 196 196)',
  color: '#fff',
  fontSize: 9,
  fontWeight: 700,
  lineHeight: '14px',
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
} as const

addons.setConfig({
  theme: {
    ...themes.normal,
    brandUrl: '',
    brandTitle: brandTitle(
      pkg.name,
      'linear-gradient(90deg, #7c6fee 0%, #4b2fc9 100%)',
    ),
  },
  sidebar: {
    // `tags: ['deprecated']` in a story file's meta puts a badge on its sidebar entry.
    // createElement, not JSX: the manager bundle compiles JSX to the classic
    // React.createElement without importing React.
    renderLabel: (item) =>
      item.type === 'component' && item.tags.includes('deprecated')
        ? createElement(
            'span',
            {
              style: { display: 'inline-flex', alignItems: 'center', gap: 6 },
            },
            item.name,
            createElement('span', { style: deprecatedBadge }, 'Deprecated'),
          )
        : item.name,
  },
})

addons.register('lido/collapse-empty-panel', (api) => {
  api.on(STORY_PREPARED, () => {
    api.togglePanel(false)
  })
})
