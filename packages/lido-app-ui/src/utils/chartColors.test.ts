import { readFileSync } from 'fs'
import { resolve } from 'path'
import { describe, expect, it } from 'vitest'

import { chartColors, chartColorValues } from './chartColors'

const tokensCss = readFileSync(
  resolve(__dirname, '../../styles/tokens.css'),
  'utf-8',
)

const resolveToken = (name: string): string => {
  const value = tokensCss.match(new RegExp(`${name}:\\s*([^;]+);`))?.[1]
  if (!value) throw new Error(`${name} is not declared`)
  const ref = value.match(/^var\((--[a-z0-9-]+)\)$/)
  return ref ? resolveToken(ref[1]) : value
}

describe('chart colours', () => {
  it('references the twelve chart tokens in order', () => {
    expect(chartColors).toHaveLength(12)
    expect(chartColors[0]).toBe('var(--lido-app-ui-color-chart-01)')
    expect(chartColors[11]).toBe('var(--lido-app-ui-color-chart-12)')
  })

  it('keeps the hex values in sync with tokens.css', () => {
    expect(chartColors.map((ref) => resolveToken(ref.slice(4, -1)))).toEqual(
      chartColorValues,
    )
  })
})
